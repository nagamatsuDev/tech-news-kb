---
{
  "uuid": "fe1cf1f1-5a30-4105-94cf-a9bdfdfeb39a",
  "ids": [
    "CVE-2026-158231"
  ],
  "title": "In libjxl versions 0.7.0 through 0.12.0 (fixed in 0.13.0), per-frame and per-decode output buffers, callbacks, and JPEG reconstruction st...",
  "summary": "In libjxl versions 0.7.0 through 0.12.0 (fixed in 0.13.0), per-frame and per-decode output buffers, callbacks, and JPEG reconstruction state in lib/jxl/decode.cc and lib/jxl/decode_to_jpeg.h were not completely reset across frame completions, frame skips (JxlDecoderSkipCurrentFrame), decoder rewinds (JxlDecoderRewind), or decoder resets (JxlDecoderReset): (1) Per-frame image output callbacks (JxlDecoderSetImageOutCallback / JxlDecoderSetMultithreadedImageOutCallback) and init_opaque were not cleared when a frame finished or was skipped, allowing a stale callback with dangling opaque state (heap use-after-free) in WriteToOutputStage, and lacking mutual exclusion between preview and full-image output buffers (#5128); (2) JxlDecoderSkipCurrentFrame() reset image_out_buffer_set but retained extra_channel_output, causing subsequent frames to write extra channels into a skipped frame's buffer (heap use-after-free write or heap-buffer-overflow write, #5026); (3) JxlDecoderRewind() and JxlDecoderReset() did not reset JxlDecoder::jpeg_decoder (jxl::JxlToJpegDecoder), causing heap-buffer-overflow writes in DecodeGroupImpl (lib/jxl/dec_group.cc) from stale JPEG component geometry or heap-use-after-free writes in JxlToJpegDecoder::WriteOutput after freeing the JxlDecoderSetJPEGBuffer() buffer (#5029, #5126).",
  "translation": "none",
  "severity": "high",
  "cvssScore": 7.5,
  "cvssVector": "CVSS:4.0/AV:L/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:X/CR:X/IR:X/AR:X/MAV:X/MAC:X/MAT:X/MPR:X/MUI:X/MVC:X/MVI:X/MVA:X/MSC:X/MSI:X/MSA:X/S:X/AU:X/R:X/V:X/RE:X/U:X",
  "os": [],
  "languages": [],
  "products": [],
  "packages": [],
  "sources": [
    "nvd"
  ],
  "links": [
    {
      "kind": "detail",
      "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-158231",
      "host": "nvd.nist.gov",
      "label": "NVD CVE-2026-158231"
    },
    {
      "kind": "patch",
      "url": "https://github.com/libjxl/libjxl/commit/153aa4adf1f25a3373aa9324885c777aca8f0904",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/libjxl/libjxl/commit/5a7da83447212fe4900fc29ce97430b881caa67e",
      "host": "github.com",
      "label": "修正 (github.com)"
    },
    {
      "kind": "patch",
      "url": "https://github.com/libjxl/libjxl/commit/ee558e954094079fdac63c96cde6f11b962dfde1",
      "host": "github.com",
      "label": "修正 (github.com)"
    }
  ],
  "publishedAt": "2026-12-23T21:18:42.780Z",
  "updatedAt": "2026-12-23T21:18:42.903Z",
  "firstSeenAt": "2026-12-24T03:00:07.104Z",
  "week": "2026-W52"
}
---

# In libjxl versions 0\.7\.0 through 0\.12\.0 \(fixed in 0\.13\.0\), per\-frame and per\-decode output buffers, callbacks, and JPEG reconstruction st\.\.\.

- **ID**: CVE\-2026\-158231
- **危険度**: High（重要） (CVSS 7.5)
- **公開**: 2026-12-23

## 原文

In libjxl versions 0\.7\.0 through 0\.12\.0 \(fixed in 0\.13\.0\), per\-frame and per\-decode output buffers, callbacks, and JPEG reconstruction state in lib/jxl/decode\.cc and lib/jxl/decode\_to\_jpeg\.h were not completely reset across frame completions, frame skips \(JxlDecoderSkipCurrentFrame\), decoder rewinds \(JxlDecoderRewind\), or decoder resets \(JxlDecoderReset\)\: \(1\) Per\-frame image output callbacks \(JxlDecoderSetImageOutCallback / JxlDecoderSetMultithreadedImageOutCallback\) and init\_opaque were not cleared when a frame finished or was skipped, allowing a stale callback with dangling opaque state \(heap use\-after\-free\) in WriteToOutputStage, and lacking mutual exclusion between preview and full\-image output buffers \(\#5128\); \(2\) JxlDecoderSkipCurrentFrame\(\) reset image\_out\_buffer\_set but retained extra\_channel\_output, causing subsequent frames to write extra channels into a skipped frame's buffer \(heap use\-after\-free write or heap\-buffer\-overflow write, \#5026\); \(3\) JxlDecoderRewind\(\) and JxlDecoderReset\(\) did not reset JxlDecoder\:\:jpeg\_decoder \(jxl\:\:JxlToJpegDecoder\), causing heap\-buffer\-overflow writes in DecodeGroupImpl \(lib/jxl/dec\_group\.cc\) from stale JPEG component geometry or heap\-use\-after\-free writes in JxlToJpegDecoder\:\:WriteOutput after freeing the JxlDecoderSetJPEGBuffer\(\) buffer \(\#5029, \#5126\)\.

## リンク

- [NVD CVE\-2026\-158231](<https://nvd.nist.gov/vuln/detail/CVE-2026-158231>)
- [修正 \(github\.com\)](<https://github.com/libjxl/libjxl/commit/153aa4adf1f25a3373aa9324885c777aca8f0904>)
- [修正 \(github\.com\)](<https://github.com/libjxl/libjxl/commit/5a7da83447212fe4900fc29ce97430b881caa67e>)
- [修正 \(github\.com\)](<https://github.com/libjxl/libjxl/commit/ee558e954094079fdac63c96cde6f11b962dfde1>)
