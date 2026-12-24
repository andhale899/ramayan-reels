"""Join finished Hindi Shorts into one long vertical video (Bal Kand = HI-EP01..12).

  python3 tools/hindi/join_long.py OUT.mp4 [work_dir]

Every Short ends with a spoken "follow for the next part". In a long video that repeats 11 times, so it is cut
from every episode but the last. CUTS, in seconds, per episode (found with Whisper word times + the quiet gap):
  hold  the picture freezes here, before the follow caption shows up
  end   the last story word is over: the voice stops here
  tail  the follow line is over: music from here plays under the frozen picture and fades out
Episodes 5 and 10 hold a retouched still (balkand/sNN.png), because their last caption also held the word "आगे".
Prints YouTube chapter times. If an episode is rendered again, its cuts must be measured again.
"""
import glob, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
VIDEOS = os.path.join(HERE, "../../videos/hi")
TAIL = 1.3  # seconds of music after the last word
CUTS = {
    1: (55.45, 55.95, 57.95), 2: (53.95, 54.45, 56.25), 3: (61.30, 61.35, 63.35), 4: (53.55, 54.05, 56.05),
    5: (53.65, 54.35, 55.95), 6: (52.50, 53.00, 54.45), 7: (52.30, 52.80, 54.70), 8: (55.20, 55.70, 58.85),
    9: (49.60, 49.65, 54.45), 10: (49.43, 50.10, 52.05), 11: (57.90, 58.40, 60.30), 12: None,
}
ENC = ["-r", "30", "-c:v", "libx264", "-preset", "veryfast", "-crf", "19", "-pix_fmt", "yuv420p", "-threads", "2",
       "-video_track_timescale", "15360", "-c:a", "pcm_s16le", "-ar", "48000", "-ac", "2"]


def duration(path):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path]))


def segment(n, work):
    src, = glob.glob(f"{VIDEOS}/HI-EP{n:02d}-*.mp4")
    out = f"{work}/seg{n:02d}.mov"
    cmd = ["ffmpeg", "-v", "error", "-y", "-i", src]
    if CUTS[n]:
        hold, end, tail = CUTS[n]
        frames, still_frames = round(hold * 30), round((end + TAIL) * 30) - round(hold * 30)
        total = (frames + still_frames) / 30
        still = f"{HERE}/balkand/s{n:02d}.png"
        graph = f"[0:v]trim=end_frame={frames},setpts=PTS-STARTPTS,format=yuv420p,setsar=1"
        if os.path.exists(still):
            cmd += ["-loop", "1", "-framerate", "30", "-t", "4", "-i", still]
            graph += (f"[a];[1:v]trim=end_frame={still_frames},scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,"
                      "setsar=1[b];[a][b]concat=n=2:v=1[c];[c]")
        else:
            graph += f",tpad=stop_mode=clone:stop={still_frames},"
        graph += (f"fade=t=out:st={total - 0.5:.3f}:d=0.5[v];"
                  f"[0:a]atrim=0:{end + 0.06},asetpts=PTS-STARTPTS[x];"
                  f"[0:a]atrim={tail}:{tail + TAIL + 0.1},asetpts=PTS-STARTPTS[y];"
                  f"[x][y]acrossfade=d=0.12:c1=tri:c2=tri,afade=t=out:st={total - 1:.3f}:d=1,apad,atrim=0:{total:.4f}[s]")
        cmd += ["-filter_complex", graph, "-map", "[v]", "-map", "[s]"]
    else:
        total = round(duration(src) * 30) / 30
        cmd += ["-af", f"apad,atrim=0:{total:.4f}", "-t", f"{total:.4f}"]
    subprocess.run(cmd + ENC + [out], check=True)
    return out


def main():
    out, work = sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "/tmp/join_long"
    os.makedirs(work, exist_ok=True)
    with ThreadPoolExecutor(3) as pool:
        segs = list(pool.map(lambda n: segment(n, work), CUTS))
    with open(f"{work}/list.txt", "w") as f:
        f.writelines(f"file '{os.path.abspath(s)}'\n" for s in segs)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", f"{work}/list.txt", "-c:v", "copy",
                    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", out], check=True)
    t = 0
    for n, s in zip(CUTS, segs):
        print(f"{int(t // 60)}:{int(t % 60):02d} EP{n} ({t:.2f})")
        t += duration(s)
    print(f"total {t:.2f}")


main()
