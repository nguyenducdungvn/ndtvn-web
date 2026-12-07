# Máy đếm lượt xem ndtvn.com

Cloudflare Worker `ndtvn-dem` + D1 `ndtvn-dem` (tài khoản kỹ thuật), địa chỉ `https://dem.ndtvn.com`.

- `POST /dem` `{p, s, n}`: ghi một lượt xem (n=1: chỉ nhịp "đang xem"), trả `{trang, dangXem, homNay, tong}`.
- `GET /thong-ke`: tổng, 30 ngày gần nhất (lượt xem, khách), 20 trang xem nhiều nhất. Trang hiển thị: /thong-ke/.
- Không cookie, không lưu IP. Mã khách ngẫu nhiên đổi mỗi ngày (localStorage). Lọc bot theo User-Agent.
- Chỉ đếm khi trang chạy trên ndtvn.com (bản xem trước local không bị tính).

Thử trên máy: `npx wrangler d1 execute ndtvn-dem --local --file schema.sql && npx wrangler dev`.
Triển khai: dán `src/index.js` vào Worker trên bảng điều khiển Cloudflare (binding D1 tên `DB`), hoặc `npx wrangler deploy` khi có API token.

Token Cloudflare cần quyền: Account › Workers Scripts: Edit, Account › D1: Edit, Zone ndtvn.com › Workers Routes: Edit (+ DNS: Edit để tạo tên miền con dem.ndtvn.com). Lưu vào GitHub Secrets tên `CLOUDFLARE_API_TOKEN`; workflow `.github/workflows/may-dem.yml` tự tạo D1, tạo bảng, triển khai.
Giới hạn: chỉ nhận yêu cầu có Origin là ndtvn.com; bot tự khai báo trong User-Agent bị loại, trình duyệt tự động giả mạo vẫn có thể lọt.
