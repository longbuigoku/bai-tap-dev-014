# Team Directory — Vite + React + TypeScript

Dự án mẫu được khởi tạo bằng **Vite + React + TypeScript**, cấu hình chuẩn **ESLint 9** + **Prettier** và lịch sử Git 3 commit thể hiện rõ quá trình chuyển đổi từ mã legacy sang cấu trúc clean code đúng convention.

---

## Mục lục

- [Tổng quan & Công nghệ](#tổng-quan--công-nghệ)
- [Cài đặt & Scripts](#cài-đặt--scripts)
- [Giải thích kết quả theo 6 yêu cầu](#giải-thích-kết-quả-theo-6-yêu-cầu)
- [Cấu trúc thư mục](#cấu-trúc-thư-mục)
- [Lịch sử Git Commit](#lịch-sử-git-commit)

---

## Tổng quan & Công nghệ

- **Build tool:** Vite 6
- **UI library:** React 19 + TypeScript 5 (`strict: true`)
- **Linter:** ESLint 9 (Flat Config) với `typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `eslint-plugin-simple-import-sort`
- **Formatter:** Prettier 3 + `eslint-config-prettier`

---

## Cài đặt & Scripts

```bash
# Cài đặt dependencies
npm install

# Chạy dev server
npm run dev

# Kiểm tra toàn bộ lỗi & cảnh báo ESLint (0 warnings allowed)
npm run lint

# Tự động sửa lỗi ESLint có thể fix
npm run lint:fix

# Format toàn bộ mã nguồn với Prettier
npm run format

# Kiểm tra định dạng Prettier
npm run format:check

# Kiểm tra TypeScript (tsc --noEmit) và build production
npm run build
```

---

## Giải thích kết quả theo 6 yêu cầu

### 1. Format & đặt tên lại 1 file cũ theo convention

- **Trước (`src/utils/format_Data_Old.ts`):**
  - Tên file sai chuẩn (`format_Data_Old.ts` pha trộn `snake_case`, `PascalCase` và hậu tố `_Old`).
  - Định dạng lộn xộn: thụt lề không đồng đều, thiếu dấu `;`, trộn dấu nháy đơn/nháy kép.
  - Dùng `any`, có biến thừa (`unused`), gọi `console.log`, tên hàm viết tắt (`fmtMoney`, `fmtDate`, `get_init`).
- **Sau (`src/utils/formatters.ts` — đổi tên bằng `git mv`):**
  - Đổi tên file theo chuẩn `camelCase`: `src/utils/formatters.ts`.
  - Format chuẩn bằng Prettier (`.prettierrc`: `singleQuote: true`, `semi: true`, `tabWidth: 2`, `printWidth: 100`).
  - Chuẩn hóa hằng số (`DEFAULT_LOCALE`, `DEFAULT_CURRENCY`) và các pure function có kiểu dữ liệu chặt chẽ:
    - `formatCurrency(amount, currency, locale)`
    - `formatJoinDate(isoDate, locale)` (trả về `'—'` khi ngày không hợp lệ)
    - `getInitials(fullName)` (xử lý khoảng trắng thừa, tên nhiều âm tiết, trả về `'?'` nếu chuỗi rỗng)
    - `normalizeSearchText(value)` (chuẩn hóa tìm kiếm tiếng Việt không dấu)

---

### 2. Sắp xếp import đúng thứ tự

- Cấu hình plugin `eslint-plugin-simple-import-sort` trong `eslint.config.js` với 2 rule:
  - `'simple-import-sort/imports': 'error'`
  - `'simple-import-sort/exports': 'error'`
- Thứ tự nhóm import bắt buộc trên toàn bộ dự án (`.ts`, `.tsx`, `.js`):
  1. **React & thư viện ngoài** (`^react`, `^@?\w`) — ví dụ: `react`, `react-dom/client`
  2. **Module nội bộ / cấp cha** (`^(@/|\.\./)`) — ví dụ: `../hooks/useFilteredUsers`, `../types/user`
  3. **Module cùng cấp / thư mục con** (`^\./`) — ví dụ: `./common/SearchInput`, `./UserCard`
  4. **Side-effect & CSS** (`^\u0000`, `^.+\.s?css$`) — ví dụ: `./App.css`, `./index.css`
- **Trước:** `src/components/user_list_page.tsx` import `../App.css` trước `react` và trộn lẫn relative import.
- **Sau:** Toàn bộ các file (`eslint.config.js`, `src/main.tsx`, `src/App.tsx`, `src/components/UserDirectory.tsx`, `src/components/UserCard.tsx`, `src/hooks/useFilteredUsers.ts`, v.v.) đều tuân thủ thứ tự trên.

---

### 3. Không còn cảnh báo ESLint

- Script `"lint": "eslint . --max-warnings 0"` trong `package.json` ép **0 error và 0 warning** mới pass.
- Các rule chính được bật trong `eslint.config.js`:
  - `js.configs.recommended` & `tseslint.configs.recommended`
  - `react-hooks/recommended` (`rules-of-hooks`, `exhaustive-deps`)
  - `react-refresh/only-export-components` (giới hạn export non-component trong `.tsx` để Fast Refresh hoạt động chuẩn)
  - `@typescript-eslint/no-explicit-any: 'error'` (loại bỏ toàn bộ `any`)
  - `@typescript-eslint/no-unused-vars: 'error'` (chỉ bỏ qua tham số bắt đầu bằng `_`)
  - `no-console: 'warn'` (đã xóa toàn bộ `console.log` khỏi mã nguồn)
  - `eqeqeq: 'error'` (thay `==` thành `===`) & `prefer-const: 'error'`
- Kết quả chạy `npm run lint`: thoát với mã `0`, không có bất kỳ lỗi hay cảnh báo nào.

---

### 4. Refactor 1 component theo convention

- **Trước (`src/components/user_list_page.tsx`):**
  - Tên file `snake_case` (`user_list_page.tsx`), khác với tên component `UserListPage`.
  - Component ôm đồm mọi thứ (monolithic): chứa mock data inline, logic lọc inline, định dạng dữ liệu, và render toàn bộ card UI trực tiếp trong một component.
  - State đặt tên tối nghĩa (`s`, `r`), dùng `any[]`, so sánh lỏng `==`, có `console.log`.
- **Sau (`src/components/UserDirectory.tsx` — đổi tên bằng `git mv`):**
  - Tên file khớp tên component theo chuẩn `PascalCase`: `src/components/UserDirectory.tsx`.
  - Nhận props có kiểu chặt chẽ (`readonly users: User[]` qua interface `UserDirectoryProps`).
  - Tách biệt rõ trách nhiệm:
    - Quản lý UI state (`searchQuery`, `selectedRole`, `isActiveOnly`) và các event handler đặt tên rõ ràng (`handleSearchChange`, `handleRoleChange`, `handleActiveToggle`, `handleResetFilters`).
    - Ủy quyền logic lọc dữ liệu cho custom hook `useFilteredUsers`.
    - Ủy quyền hiển thị từng thành viên cho `UserCard`, ô tìm kiếm cho `SearchInput`, trạng thái trống cho `EmptyState`.
  - Bổ sung thuộc tính accessibility (`aria-label`, `aria-pressed`, `role="group"`, `aria-live="polite"`).

---

### 5. Naming + clean code + tách reusable

#### Quy ước đặt tên (Naming Conventions)

| Loại                    | Quy ước                            | Ví dụ trong dự án                                                                           |
| ----------------------- | ---------------------------------- | ------------------------------------------------------------------------------------------- |
| Component & file `.tsx` | `PascalCase`                       | `UserDirectory.tsx`, `UserCard.tsx`, `SearchInput.tsx`, `StatusBadge.tsx`, `EmptyState.tsx` |
| Custom hook & file      | `useCamelCase`                     | `src/hooks/useFilteredUsers.ts` (`useFilteredUsers`)                                        |
| Utility / Data / Types  | `camelCase`                        | `src/utils/formatters.ts`, `src/data/mockUsers.ts`, `src/types/user.ts`                     |
| Event handler           | `handle*` (nội bộ) / `on*` (props) | `handleSearchChange`, `handleResetFilters` / `onChange`, `onAction`                         |
| Boolean state / flag    | `is*` / `has*`                     | `isActiveOnly`, `isSelected`, `hasActiveFilters`                                            |
| Hằng số cấu hình        | `UPPER_SNAKE_CASE`                 | `DEFAULT_LOCALE`, `DEFAULT_CURRENCY`, `ROLE_FILTER_OPTIONS`, `STATUS_CONFIG`, `MOCK_USERS`  |

#### Các module tái sử dụng (Reusable) đã tách

- **Types (`src/types/user.ts`):** `User`, `UserRole`, `UserStatus`, `RoleFilter` dùng chung xuyên suốt app.
- **Mock Data (`src/data/mockUsers.ts`):** Tách `MOCK_USERS` ra khỏi component để dễ thay thế bằng API sau này.
- **Custom Hook (`src/hooks/useFilteredUsers.ts`):** Gom logic tìm kiếm tiếng Việt không dấu, lọc role, lọc trạng thái active và tính `activeUserCount` / `hasActiveFilters` với `useMemo`.
- **UI Components dùng chung (`src/components/common/`):**
  - `SearchInput.tsx`: Ô tìm kiếm controlled, có label ẩn hỗ trợ screen reader và nút xóa nhanh (`×`).
  - `StatusBadge.tsx`: Hiển thị trạng thái `active` / `pending` / `inactive` qua mapping `STATUS_CONFIG` đồng nhất.
  - `EmptyState.tsx`: Khối thông báo khi không có kết quả, hỗ trợ nút action tùy chọn (`actionLabel`, `onAction`).
- **Presentation Component (`src/components/UserCard.tsx`):** Render thông tin 1 thành viên độc lập với danh sách.

---

### 6. Comment đúng chỗ

- **Loại bỏ comment thừa ("what" comments)** ở code cũ như `// format money`, `// state for search`, `// filter users`, `// convert to date object` — vì tên biến và tên hàm sạch đã tự giải thích ý định.
- **Giữ & viết comment có giá trị ("why" & contract JSDoc):**
  - **JSDoc cho public utilities** (`src/utils/formatters.ts`, `src/hooks/useFilteredUsers.ts`): mô tả contract, giá trị mặc định và fallback khi input lỗi (ví dụ `formatJoinDate` trả về `'—'` khi date không hợp lệ).
  - **Giải thích edge case không hiển nhiên** trong `normalizeSearchText` (`src/utils/formatters.ts`):
    - `// Replace 'đ' explicitly because Unicode NFD normalization does not decompose it.`
  - **Giải thích lý do nghiệp vụ & accessibility**:
    - `src/hooks/useFilteredUsers.ts`: `// Match both accented and unaccented Vietnamese inputs against name or email.`
    - `src/components/UserDirectory.tsx`: `{/* Announce filtered result count changes politely for screen readers. */}` giải thích việc gắn `aria-live="polite"`.

---

## Cấu trúc thư mục

```text
bai-tap-dev-014/
├── .gitignore
├── .prettierignore
├── .prettierrc
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── App.css
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── vite-env.d.ts
    ├── components/
    │   ├── UserCard.tsx
    │   ├── UserDirectory.tsx
    │   └── common/
    │       ├── EmptyState.tsx
    │       ├── SearchInput.tsx
    │       └── StatusBadge.tsx
    ├── data/
    │   └── mockUsers.ts
    ├── hooks/
    │   └── useFilteredUsers.ts
    ├── types/
    │   └── user.ts
    └── utils/
        └── formatters.ts
```

---

## Lịch sử Git Commit

1. `chore: init vite react-ts project with legacy files` — Khởi tạo Vite + React + TS cùng file legacy (`format_Data_Old.ts`, `user_list_page.tsx`) làm baseline so sánh.
2. `refactor: format and rename legacy utility file to convention` — Dùng `git mv` đổi `format_Data_Old.ts` thành `formatters.ts`, format Prettier, bổ sung TypeScript types và JSDoc chuẩn.
3. `refactor: restructure UserDirectory component, extract reusables, add README, and fix lint` — Đổi `user_list_page.tsx` thành `UserDirectory.tsx`, tách types/data/hook/common components, sắp xếp import, đạt 0 ESLint warnings và hoàn thiện `README.md`.
