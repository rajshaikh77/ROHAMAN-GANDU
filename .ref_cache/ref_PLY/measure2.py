import cv2
import numpy as np

vid = r"c:\3D video automation (2)\.ref_cache\ref_PLY\PL-Yro2meY4_1080p.mp4"
cap = cv2.VideoCapture(vid)

# 1. Extract 30fps strip around 'The' -> 'balls' or 'never' -> 'would' (f=897..905, 29.90s..30.17s) on clean corkboard
# Notice at f=898 -> 899 -> 900 -> 907, wait: let's inspect exact frames around f=896..909 for caption bounding box ONLY of the caption text (corkboard has no white pixels!)
print("=== 30fps caption pop-in measurement (f=896..910) ===")
for f in range(896, 912):
    cap.set(cv2.CAP_PROP_POS_FRAMES, f)
    ok, frame = cap.read()
    if not ok: break
    # Corkboard around y=0.67..0.74, x=0.35..0.65: wait, white card paper can appear near edges, so restrict x=0.39..0.61, y=0.685..0.725
    roi = frame[int(0.680*1920):int(0.730*1920), int(0.40*1080):int(0.60*1080)]
    white = (roi[:,:,0]>240) & (roi[:,:,1]>240) & (roi[:,:,2]>240)
    ys, xs = np.where(white)
    if len(ys):
        print(f"f={f} ({f/30:.3f}s): w={int(xs.max()-xs.min()+1)}px h={int(ys.max()-ys.min()+1)}px ymin={0.680+ys.min()/1920:.4f}")
    else:
        print(f"f={f} ({f/30:.3f}s): empty")

# Also test f=1112..1122 ('the' -> 'idea' around 37.06s..37.40s) against dark blue shirt!
print("=== 30fps caption pop-in measurement (f=1110..1124, 'the' -> 'idea') ===")
for f in range(1110, 1125):
    cap.set(cv2.CAP_PROP_POS_FRAMES, f)
    ok, frame = cap.read()
    if not ok: break
    roi = frame[int(0.680*1920):int(0.730*1920), int(0.35*1080):int(0.65*1080)]
    white = (roi[:,:,0]>240) & (roi[:,:,1]>240) & (roi[:,:,2]>240)
    ys, xs = np.where(white)
    if len(ys):
        print(f"f={f} ({f/30:.3f}s): w={int(xs.max()-xs.min()+1)}px h={int(ys.max()-ys.min()+1)}px")

# 2. Measure stickman proportions on kf_02_06.45s_plates_tags.jpg (standing/sitting full-body at x~520) and shot_002_first.jpg (standing full-body at 4.0s)
img = cv2.imread(r"c:\3D video automation (2)\.ref_cache\ref_PLY\rea\shots\shot_002_first.jpg")
# Wait: shot_002_first is mid-dissolve! Use t=5.25s where he stands upright!
cap.set(cv2.CAP_PROP_POS_FRAMES, int(5.25 * 30))
ok, stand = cap.read()
cv2.imwrite(r"c:\3D video automation (2)\.ref_cache\ref_PLY\keyframes\kf_stand_05.25s.jpg", stand)
# Measure vertical spans along x=520 (center of character)
# Find bright hair top, face bottom/chin, torso bottom, feet bottom via visual inspection + vertical brightness profile
col = stand[:, 500:550, :]
# Print rough bounding rows of hair/head/torso/legs
print("=== Stickman vertical sample at t=5.25s (x=515) ===")
for y in range(250, 1650, 50):
    b, g, r = stand[y, 515]
    print(f"y={y} ({y/1920:.2f}): #{r:02X}{g:02X}{b:02X}", end=" | ")
    if (y - 250) % 200 == 150:
        print()
print()

# 3. Measure exact palette hexes in clean regions of kf04 (brain), kf01 (outline), kf10 (truck), kf07 (brainwave)
k4 = cv2.imread(r"c:\3D video automation (2)\.ref_cache\ref_PLY\keyframes\kf_04_12.85s_xray_brain.jpg")
# Sample brain pink near center of brain (approx x=470, y=545 in 1080x1920)
for name, x, y in [("brain_pink", 470, 545), ("xray_cyan_fill", 560, 880), ("xray_cyan_rim", 630, 880), ("nerve_yellow", 460, 950)]:
    b, g, r = k4[y, x]
    print(f"{name} ({x},{y}): #{r:02X}{g:02X}{b:02X}")

k1 = cv2.imread(r"c:\3D video automation (2)\.ref_cache\ref_PLY\keyframes\kf_01_02.85s_shocked.jpg")
for name, x, y in [("char_outline", 315, 700), ("shirt_lit", 430, 960), ("shirt_shadow", 600, 1080), ("face_lit", 500, 740), ("face_shadow", 650, 780), ("rug_cream", 200, 1500), ("rug_dark_brown", 275, 1500)]:
    b, g, r = k1[y, x]
    print(f"{name} ({x},{y}): #{r:02X}{g:02X}{b:02X}")

k10 = cv2.imread(r"c:\3D video automation (2)\.ref_cache\ref_PLY\keyframes\kf_10_30.80s_magnet_car.jpg")
for name, x, y in [("truck_teal", 430, 1060), ("magnet_red", 715, 1060), ("card_white", 400, 1200), ("red_string", 480, 560)]:
    b, g, r = k10[y, x]
    print(f"{name} ({x},{y}): #{r:02X}{g:02X}{b:02X}")
