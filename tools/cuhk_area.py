"""Game area for the CUHK map, in HK1980 Grid metres, aligned to the 750 x 600 m LandsD sheets."""

E_MIN, E_MAX = 838250, 841250
N_MIN, N_MAX = 830000, 832400
# Local scene origin (x = E - E0, z = -(N - N0), y = metres above Principal Datum).
E0, N0 = 839850, 830800


def sheet_for(e, n):
    col20, row20 = int((e - 800000) // 15000), int((848000 - n) // 12000)
    s20 = row20 * 4 + col20 + 1
    x0, ytop = 800000 + col20 * 15000, 848000 - row20 * 12000
    qx, qy = int((e - x0) // 7500), int((ytop - n) // 6000)
    quad = ["NW", "NE", "SW", "SE"][qy * 2 + qx]
    qx0, qytop = x0 + qx * 7500, ytop - qy * 6000
    c, r = int((e - qx0) // 1500), int((qytop - n) // 1200)
    sx0, sytop = qx0 + c * 1500, qytop - r * 1200
    sub = "ABCD"[int((sytop - n) // 600) * 2 + int((e - sx0) // 750)]
    return f"{s20}-{quad}-{r * 5 + c + 1}{sub}"


def sheets():
    out = []
    n = N_MAX - 300
    while n > N_MIN:
        e = E_MIN + 375
        while e < E_MAX:
            out.append(sheet_for(e, n))
            e += 750
        n -= 600
    return out


if __name__ == "__main__":
    print(sheets())
