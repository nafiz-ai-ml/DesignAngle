# DesignAngle — Logo Package (Proposal v1.0)

**Status:** brand_guidelines.md অনুযায়ী এটি proposal; approve না হওয়া পর্যন্ত final identity নয়।

## কনসেপ্ট
- মার্কটি একই সঙ্গে **"A"** অক্ষর এবং একটি **কোণ (angle)** — নামের "Angle" অংশটাই ফর্ম হয়েছে।
- ভেতরের ছোট বাঁকা রেখাটি জ্যামিতিতে কোণ মাপার চিহ্ন (∠), এটিই accent রঙে।
- generic `</>` বা code-icon ব্যবহার করা হয়নি (brand_guidelines.md §6)।
- রং `design.md` থেকে: Ink #171923, Paper #F7F7F4, Accent #5B5CE2, dark-এ Accent #9A9BF5।
- wordmark: Inter Display (Bold "Design" + Medium "Angle"), সব অক্ষর outline করা, তাই ফন্ট ইনস্টল না থাকলেও ঠিক দেখাবে।

## ফোল্ডার
| ফোল্ডার | কী আছে |
|---|---|
| 00_Logo_Sheet_Preview | সব ভার্সনের একটি পৃষ্ঠার overview (PNG + PDF) |
| 01_Horizontal_Logo | প্রধান লোগো — header/ডকুমেন্টে ব্যবহার |
| 02_Stacked_Logo | উপরে মার্ক, নিচে নাম — চৌকো জায়গার জন্য |
| 03_Logomark_Symbol | শুধু মার্ক |
| 04_Wordmark_Only | শুধু লেখা |
| 05_Favicon_and_App_Icons | favicon.ico/svg, 16/32/48px, apple-touch, android 192/512, maskable, site.webmanifest |
| 06_Social_and_Open_Graph | Facebook/LinkedIn/Instagram অ্যাভাটার (1080px), OG image 1200x630 (light + dark) |

প্রতিটি লোগো ফোল্ডারে চারটি ভার্সন: `color` (হালকা ব্যাকগ্রাউন্ডে), `reverse` (গাঢ় ব্যাকগ্রাউন্ডে), `black`, `white`।
- `SVG/` — vector, ওয়েবসাইট ও প্রিন্টের জন্য সেরা
- `PNG/` — transparent ব্যাকগ্রাউন্ড
- `PNG_with_background/` — reverse/white ভার্সনের প্রিভিউ, ব্যাকগ্রাউন্ডসহ

## ব্যবহারের নিয়ম
- চারপাশে ফাঁকা জায়গা: মার্কের উচ্চতার অর্ধেক।
- ন্যূনতম সাইজ: horizontal লোগো 120px, শুধু মার্ক 16px।
- লোগো টানা, ঘোরানো, রং বদল বা shadow/effect দেওয়া যাবে না।
- রঙিন লোগো কেবল সাদা/Paper ব্যাকগ্রাউন্ডে; গাঢ় ব্যাকগ্রাউন্ডে `reverse`।
- ছবি বা কম contrast-এর ব্যাকগ্রাউন্ডে `black` বা `white` ব্যবহার করুন।

## ওয়েবসাইটে বসানো
WordPress: Appearance → Customize → Site Identity → Site Icon-এ `android-chrome-512x512.png` দিন। বাকি ট্যাগ `05_Favicon_and_App_Icons/HOW_TO_ADD_TO_WEBSITE.html.txt`-এ আছে।
Elementor header-এ লোগোর জন্য `SVG/designangle-horizontal-color.svg` ব্যবহার করুন (SVG upload আগে enable করে নিতে হতে পারে; না হলে 800px PNG)।

## পরিচিত সীমাবদ্ধতা
- design.md-এর পছন্দ ফন্ট Manrope, কিন্তু এই পরিবেশে সেটি ছিল না; তাই Inter Display ব্যবহার হয়েছে (typography.md-এর fallback-এর কাছাকাছি)।
- ছোট সাইজে (16px) ভেতরের কোণ-চিহ্নটি প্রায় অদৃশ্য হয়ে যায়, তখন "A" আকৃতিই পরিচয় বহন করে।
