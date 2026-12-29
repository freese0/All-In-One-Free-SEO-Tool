/**
 * Vietnamese interface dictionary: English string -> Vietnamese.
 *
 * Keys are matched against rendered text nodes and a few attributes
 * (placeholder / title / aria-label). Missing key = English is shown, so
 * this file can grow by screen without touching components.
 *
 * VI_MANUAL below holds hand-checked core strings (navigation, common
 * labels) and wins over the generated vi-auto.json, which covers the rest
 * of the UI.
 */
import VI_AUTO from "./vi-auto.json";

const VI_MANUAL: Record<string, string> = {
  // Navigation groups
  Essentials: "Cơ bản",
  Everyday: "Hằng ngày",
  Content: "Nội dung",
  "Keywords & ranks": "Từ khoá & thứ hạng",
  "Backlinks & outreach": "Backlink & đặt link",
  "Local SEO": "SEO địa phương",
  "Competitors & brand": "Đối thủ & thương hiệu",
  "AI visibility": "Hiển thị trên AI",
  "Monitoring + history": "Giám sát + lịch sử",
  Imports: "Nhập dữ liệu",
  Deliverables: "Sản phẩm bàn giao",
  Account: "Tài khoản",
  More: "Thêm",
  "Needs an account": "Cần tài khoản",
  "Needs AI connected": "Cần kết nối AI",

  // Navigation items
  Dashboard: "Tổng quan",
  Clients: "Khách hàng",
  Audits: "Kiểm tra SEO",
  Tasks: "Công việc",
  Reports: "Báo cáo",
  "All tools": "Tất cả công cụ",
  "Use with Claude": "Dùng với Claude",
  "SEO chat": "Chat SEO",
  "Morning briefing": "Bản tin sáng",
  "Weekly digest": "Tổng hợp tuần",
  "Instant audit": "Kiểm tra nhanh",
  Leads: "Khách tiềm năng",
  "AI agent": "Trợ lý AI",
  Autopilot: "Tự động (Autopilot)",
  Capacity: "Năng lực",
  "Activity log": "Nhật ký hoạt động",
  "Title A/B tests": "Thử tiêu đề A/B",
  "Meta rewrite batch": "Viết lại meta hàng loạt",
  "Tracked keywords": "Từ khoá đang theo dõi",
  Cannibalization: "Trùng lặp từ khoá",
  "Core Web Vitals": "Core Web Vitals",
  "SERP scans archive": "Lưu trữ quét SERP",
  "Branded vs non-branded": "Thương hiệu và không thương hiệu",
  Backlinks: "Backlink",
  "Link building": "Xây dựng liên kết",
  Outreach: "Đặt link (outreach)",
  "Broken links": "Liên kết hỏng",
  "Google Business Profile": "Google Business Profile",
  Citations: "Trích dẫn (citations)",
  "Local rank tracker": "Theo dõi hạng địa phương",
  "Local rank heatmap": "Bản đồ nhiệt hạng địa phương",
  Competitors: "Đối thủ",
  "Brand visibility": "Độ hiển thị thương hiệu",
  "Site compare": "So sánh site",
  "AI visibility tracker": "Theo dõi hiển thị AI",
  "AI chat history": "Lịch sử chat AI",
  "Page monitor": "Theo dõi thay đổi trang",
  Snapshots: "Ảnh chụp",
  "Tool run history": "Lịch sử chạy công cụ",
  "Algorithm updates": "Cập nhật thuật toán",
  "SEO news": "Tin SEO",
  "Import (all sources)": "Nhập dữ liệu (mọi nguồn)",
  "Generate all reports": "Tạo tất cả báo cáo",
  "Report archive": "Lưu trữ báo cáo",
  Automations: "Tự động hoá",
  Proposals: "Đề xuất",
  Invoices: "Hoá đơn",
  "Get started": "Bắt đầu",
  "Connect accounts": "Kết nối tài khoản",
  Settings: "Cài đặt",
  Docs: "Tài liệu",
  Learn: "Học",
  "Knowledge hub": "Kho kiến thức",
  "Support & about": "Hỗ trợ & giới thiệu",

  // Shell
  Search: "Tìm kiếm",
  "Search (⌘K)": "Tìm kiếm (⌘K)",
  "Search clients, keywords, tasks…": "Tìm khách hàng, từ khoá, công việc…",
  "Search clients, keywords, tasks, audits, competitors, briefs…":
    "Tìm khách hàng, từ khoá, công việc, audit, đối thủ, brief…",
  "Filter navigation": "Lọc menu",
  "Filter…": "Lọc…",
  "Collapse sidebar": "Thu gọn thanh bên",
  "Expand sidebar": "Mở rộng thanh bên",
  Notifications: "Thông báo",
  "Mark all read": "Đánh dấu đã đọc",
  "Close menu": "Đóng menu",
  "Open menu": "Mở menu",
  "Profile menu": "Menu cá nhân",
  "AI assistant": "Trợ lý AI",
  "AI assistant — Esc to close": "Trợ lý AI — Esc để đóng",
  "Ask anything about your SEO data": "Hỏi bất cứ điều gì về dữ liệu SEO của bạn",
  "Ask about your SEO data…": "Hỏi về dữ liệu SEO của bạn…",
  "Quick search — Cmd / Ctrl + K": "Tìm nhanh — Cmd / Ctrl + K",
  "Start typing to search across everything you've added.":
    "Gõ để tìm kiếm trong mọi thứ bạn đã thêm.",
  "No results": "Không có kết quả",
  "Searching…": "Đang tìm…",
  Help: "Trợ giúp",
  Close: "Đóng",
  Cancel: "Huỷ",
  Done: "Xong",
  Back: "Quay lại",
  Next: "Tiếp",
  Open: "Mở",
  "Loading…": "Đang tải…",
  "Switch to dark theme": "Chuyển sang nền tối",
  "Match system theme": "Theo giao diện hệ thống",
  "Switch to light theme": "Chuyển sang nền sáng",
  "Switch to Vietnamese": "Chuyển sang Tiếng Việt",
  "Switch to English": "Chuyển sang English",

  // Common labels
  Save: "Lưu",
  Saved: "Đã lưu",
  Delete: "Xoá",
  Edit: "Sửa",
  Add: "Thêm",
  Run: "Chạy",
  Refresh: "Làm mới",
  Status: "Trạng thái",
  Score: "Điểm",
  Country: "Quốc gia",
  Language: "Ngôn ngữ",
  City: "Thành phố",
  Name: "Tên",
  URL: "URL",
  Export: "Xuất",
  Import: "Nhập",
  "Add client": "Thêm khách hàng",
  "Add a new client": "Thêm khách hàng mới",
  "Add your first client": "Thêm khách hàng đầu tiên",

  // Install-health banner on the dashboard: strings built in JS/TS, which the
  // TSX text-node scan never saw (JSX expressions, ternary literals, lib/).
  "Work is being found but not finished": "Có việc được phát hiện nhưng chưa hoàn thành",
  "Some of this install is not working": "Một số phần của bản cài này đang lỗi",
  Checked: "Kiểm tra lúc",
  "at an unknown time": "không rõ lúc nào",
  "Set what the agent may do": "Đặt quyền cho agent",
  "Set up a rank source": "Thiết lập nguồn thứ hạng",
  "Review and apply": "Xem lại và áp dụng",
  "Search Console is the best source and is free for sites you own. Failing that, rank checks need a self-hosted SearXNG (one command: docker compose --profile searxng up -d) or a Brave key — Google and Bing block direct automated requests, so the headless browser fallback returns a CAPTCHA rather than results.":
    "Search Console là nguồn tốt nhất và miễn phí cho site bạn sở hữu. Nếu không có, kiểm tra thứ hạng cần SearXNG tự host (một lệnh: docker compose --profile searxng up -d) hoặc khoá Brave — Google và Bing chặn request tự động trực tiếp, nên trình duyệt headless chỉ trả về CAPTCHA thay vì kết quả.",
};

/** Câu có số/chèn động (template string) — khớp theo mẫu, thay bằng $1, $2… */
export const VI_PATTERNS: { pattern: RegExp; replace: string }[] = [
  {
    pattern: /^(\d+) open tasks?, and nothing finished in (\d+) days$/,
    replace: "$1 công việc đang mở, chưa hoàn thành việc nào trong $2 ngày",
  },
  { pattern: /^, and (\d+) more$/, replace: ", và $1 mục nữa" },
  {
    pattern:
      /^(\d+) agent runs? have happened and (\d+) changes? (?:has|have) been applied and verified\. Finding work is not the same as doing it\.$/,
    replace:
      "$1 lần agent chạy và $2 thay đổi đã được áp dụng và xác minh. Phát hiện ra việc không giống như làm xong việc.",
  },
  {
    pattern: /^(\d+) keywords? tracked, no positions recorded in (\d+) days$/,
    replace: "$1 từ khoá đang theo dõi, chưa ghi nhận thứ hạng nào trong $2 ngày",
  },
  {
    pattern: /^Only (\d+) of (\d+) tracked keywords have a recent position$/,
    replace: "Chỉ $1/$2 từ khoá đang theo dõi có thứ hạng gần đây",
  },
  {
    pattern:
      /^(\d+)% of your list has a reading from the last (\d+) days, and (\d+) keywords? (?:has|have) never been checked at all\. The rest show an empty graph rather than an error\. Search Console is the best source.*$/,
    replace:
      "$1% danh sách của bạn có số liệu trong $2 ngày qua, và $3 từ khoá chưa từng được kiểm tra. Phần còn lại hiển thị biểu đồ trống chứ không báo lỗi. Search Console là nguồn tốt nhất và miễn phí cho site bạn sở hữu. Nếu không có, kiểm tra thứ hạng cần SearXNG tự host (một lệnh: docker compose --profile searxng up -d) hoặc khoá Brave — Google và Bing chặn request tự động trực tiếp, nên trình duyệt headless chỉ trả về CAPTCHA thay vì kết quả.",
  },
  {
    pattern:
      /^(\d+)% of your list has a reading from the last (\d+) days\. The rest show an empty graph rather than an error\. Search Console is the best source.*$/,
    replace:
      "$1% danh sách của bạn có số liệu trong $2 ngày qua. Phần còn lại hiển thị biểu đồ trống chứ không báo lỗi. Search Console là nguồn tốt nhất và miễn phí cho site bạn sở hữu. Nếu không có, kiểm tra thứ hạng cần SearXNG tự host (một lệnh: docker compose --profile searxng up -d) hoặc khoá Brave — Google và Bing chặn request tự động trực tiếp, nên trình duyệt headless chỉ trả về CAPTCHA thay vì kết quả.",
  },
];

export const VI_DICTIONARY: Record<string, string> = {
  ...VI_AUTO,
  ...VI_MANUAL,
};
