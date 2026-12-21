import cv2
import glob
import os
import numpy as np

base = r"c:\3D video automation (2)\.ref_cache\ref_PLY"
vid = os.path.join(base, "PL-Yro2meY4_1080p.mp4")

for path in sorted(glob.glob(os.path.join(base, "keyframes", "*.jpg"))):
    img = cv2.imread(path)
    h, w, _ = img.shape
    roi = img[int(0.65 * h):int(0.78 * h), int(0.15 * w):int(0.85 * w)]
    white = (roi[:, :, 0] > 230) & (roi[:, :, 1] > 230) & (roi[:, :, 2] > 230)
    ys, xs = np.where(white)
    if len(ys):
        ymin = (int(0.65 * h) + int(ys.min())) / h
        ymax = (int(0.65 * h) + int(ys.max())) / h
        ycen = (ymin + ymax) / 2.0
        px_h = int(ys.max() - ys.min() + 1)
        px_w = int(xs.max() - xs.min() + 1)
        print(f"{os.path.basename(path)}: y={ymin:.3f}-{ymax:.3f} (cen={ycen:.3f}) h={px_h}px w={px_w}px")

cap = cv2.VideoCapture(vid)
# Inspect 30fps caption pop-in frames around t=4.6-5.2s and t=29.8-30.5s
for label, f_start, f_end in [("First->you_put", 135, 152), ("never->would", 890, 910)]:
    print(f"--- {label} ---")
    for f in range(f_start, f_end):
        cap.set(cv2.CAP_PROP_POS_FRAMES, f)
        ok, frame = cap.read()
        if not ok:
            break
        roi = frame[int(0.66 * 1920):int(0.76 * 1920), int(0.2 * 1080):int(0.8 * 1080)]
        white = (roi[:, :, 0] > 235) & (roi[:, :, 1] > 235) & (roi[:, :, 2] > 235)
        ys, xs = np.where(white)
        if len(ys):
            print(f"  f={f} ({f/30:.3f}s): h={int(ys.max()-ys.min()+1)}px w={int(xs.max()-xs.min()+1)}px")

def med_hex(img, x0, y0, x1, y1):
    patch = img[int(y0):int(y1), int(x0):int(x1)]
    b, g, r = np.median(patch.reshape(-1, 3), axis=0).astype(int)
    return f"#{r:02X}{g:02X}{b:02X}"

k1 = cv2.imread(os.path.join(base, "keyframes", "kf_01_02.85s_shocked.jpg"))
print("kf01 wall_sage:", med_hex(k1, 50, 400, 200, 600),
      "face_lit:", med_hex(k1, 480, 680, 560, 740),
      "shirt_blue:", med_hex(k1, 480, 1000, 560, 1100),
      "rug_cream:", med_hex(k1, 200, 1450, 230, 1480),
      "rug_brown:", med_hex(k1, 130, 1450, 160, 1480),
      "hair:", med_hex(k1, 400, 520, 460, 560),
      "bulb:", med_hex(k1, 635, 115, 655, 145))

k4 = cv2.imread(os.path.join(base, "keyframes", "kf_04_12.85s_xray_brain.jpg"))
print("kf04 xray_cyan:", med_hex(k4, 520, 950, 570, 1020),
      "brain_pink:", med_hex(k4, 420, 560, 480, 600))

k6 = cv2.imread(os.path.join(base, "keyframes", "kf_06_22.50s_edison_lab.jpg"))
print("kf06 lab_floor:", med_hex(k6, 800, 1400, 900, 1500),
      "edison_vest:", med_hex(k6, 480, 1180, 540, 1260),
      "edison_hair:", med_hex(k6, 440, 680, 490, 710))

k7 = cv2.imread(os.path.join(base, "keyframes", "kf_07_25.50s_submerged_waves.jpg"))
print("kf07 teal_water:", med_hex(k7, 700, 500, 800, 600),
      "purple_hypna:", med_hex(k7, 200, 920, 260, 980),
      "deep_navy:", med_hex(k7, 700, 1600, 800, 1700))

k10 = cv2.imread(os.path.join(base, "keyframes", "kf_10_30.80s_magnet_car.jpg"))
print("kf10 corkboard:", med_hex(k10, 100, 1400, 200, 1500),
      "card_paper:", med_hex(k10, 400, 1300, 450, 1340),
      "truck_teal:", med_hex(k10, 380, 1070, 420, 1090))

k11 = cv2.imread(os.path.join(base, "keyframes", "kf_11_32.00s_elevator_hypna.jpg"))
print("kf11 elev_wood:", med_hex(k11, 200, 400, 280, 500),
      "elev_carpet:", med_hex(k11, 220, 1750, 320, 1850),
      "hypna_purple:", med_hex(k11, 600, 680, 700, 760))
