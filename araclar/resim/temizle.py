import cv2, numpy as np, sys
im = cv2.imread(sys.argv[1]); h, w = im.shape[:2]
b, g, r = [im[..., i].astype(int) for i in range(3)]
beyaz = (r > 215) & (g > 215) & (b > 215)
sari = (r > 200) & (g > 160) & (b < 140) & (r - b > 90)
m = np.zeros((h, w), np.uint8)
band = np.zeros((h, w), bool); band[960:1080, 110:1090] = True
m[(beyaz | sari) & band] = 255
m = cv2.dilate(m, np.ones((27, 27), np.uint8))
m[~band] = 0
out = cv2.inpaint(im, m, 15, cv2.INPAINT_TELEA)
cv2.imwrite(sys.argv[2], out)
cv2.imwrite(sys.argv[2].replace('.png', '_m.png'), m)
