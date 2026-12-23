/*
 * Where the globe has land, as a grid of dots every 3 degrees of latitude from 81 N to
 * 54 S (no Antarctica). Each row holds about 120 x cos(latitude) evenly spaced dots,
 * from 180 W eastwards, one bit per dot (1 = land), written as hex.
 *
 * Made from Natural Earth's 1:110m land outlines (naturalearthdata.com), which are in
 * the public domain: free to use without permission or credit.
 */
const TOP = 81;
const STEP = 3;
const ROWS = [
  "07820",
  "05e4000",
  "00bc0990",
  "03e7003f40",
  "3eb9c0c3ffe",
  "bffa763bffff8",
  "3ff8980ffffffc",
  "1bfc40019fffff4",
  "00ff18010fffffc40",
  "007fef0007fffffe20",
  "001fffc007fffffff00",
  "000fffd001fffffffe00",
  "0007fff0003bbdffffe000",
  "0003ffe00039617ffff8000",
  "0001ffe0000c07effff90000",
  "0000fff00000603fffff84000",
  "00003ff00000fc0ffffff10000",
  "00001fd800007fffdffffe0000",
  "0000078400007ffff7ffff80000",
  "0000038000003fffdf0fffe00000",
  "000001c800001fffffc1e7800000",
  "0000007880000ffffbe0e1e100000",
  "0000000e00000ffffec0307800000",
  "00000002000007ffff80102c000000",
  "00000000fe0001fffff00008200000",
  "000000003f8000f7fff00000000000",
  "000000003fe00001fff00008600000",
  "000000007fe00001ffc00006e00000",
  "000000007ffe0001ff80000268e200",
  "000000007fff0000ff000000007000",
  "000000007fff0000ff800000002800",
  "000000007ffc0001ff000000000000",
  "000000003ff80003fe4000003c800",
  "000000001ff80007f9800000fe004",
  "000000003fe0000fe200000ffc10",
  "000000007f80001fcc00003ff800",
  "00000000fe00003e000001ffe00",
  "00000001fc000078000007ff00",
  "00000003f00000c0000018f800",
  "0000000780000000000003810",
  "0000000c0000000000000010",
  "00000030000000000000810",
  "0000006000000000000020",
  "00000180000000000000",
  "0000020000000000000",
  "000004000000000000",
];

/** Latitude and longitude, in degrees, of every dot that is on land. */
export function landDots() {
  const dots: [lat: number, lon: number][] = [];
  ROWS.forEach((hex, row) => {
    const lat = TOP - row * STEP;
    const count = Math.round((360 / STEP) * Math.cos((lat * Math.PI) / 180));
    for (let i = 0; i < count; i++) {
      const bits = parseInt(hex[i >> 2], 16);
      if (bits & (8 >> (i & 3))) dots.push([lat, -180 + (360 * (i + 0.5)) / count]);
    }
  });
  return dots;
}
