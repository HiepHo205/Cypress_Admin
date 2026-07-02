# Vue 3 + TypeScript + Vite

Dự án admin này đang được tổ chức theo cấu trúc module hóa để dễ mở rộng và quản lý logic GraphQL.

## Cấu trúc thư mục src

### pages

Chứa các trang chính của hệ thống như dashboard, users, companies, ... Mỗi trang thường là một route riêng và được render từ router.

### modules

Chứa các module nghiệp vụ độc lập, ví dụ:

- auth: xác thực người dùng, login, logout, lưu token
- users: quản lý người dùng
- companies: quản lý công ty
- services, subscriptions, payments, cms, settings: các module chức năng khác

Mỗi module có thể gồm:

- graphql/: các query, mutation, fragment GraphQL
- composables/: logic dùng lại bằng Vue Composition API
- services/: gọi API hoặc xử lý business logic
- stores/: state quản lý theo Pinia
- components/: component riêng của module
- types/: kiểu dữ liệu liên quan

### router

Chứa cấu hình route của ứng dụng, bao gồm route definition và guards.

### layouts

Chứa các layout tổng quát như AdminLayout, AuthLayout, BlankLayout để tái sử dụng cho các trang.

### components

Chứa các component dùng chung cho toàn bộ ứng dụng, phân theo nhóm như ui, tables, forms, shared.

### lib

Chứa các helper kết nối hệ thống như Apollo client, xử lý lỗi GraphQL, auth helper.

### stores

Chứa store dùng chung của toàn ứng dụng, ví dụ app store và UI store.

### types, constants, utils

Chứa kiểu dữ liệu, hằng số và các hàm tiện ích dùng chung.

### assets

Chứa tài nguyên tĩnh như hình ảnh, font, icon, stylesheet chung.

## Bắt đầu phát triển

- Chạy dự án: `npm run dev`
- Build production: `npm run build`

Tài liệu tham khảo:

- [Vue 3 Script Setup](https://v3.vuejs.org/api/sfc-script-setup.html)
- [Vue TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup)
