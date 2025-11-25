import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Bánh Tráng Trộn Đặc Biệt",
    price: 25000,
    category: "food",
    image: "https://images.unsplash.com/photo-1621245749317-0988cc26771d?q=80&w=600&auto=format&fit=crop",
    description: "Bánh tráng phơi sương trộn xoài, khô bò, trứng cút béo ngậy.",
    rating: 5
  },
  {
    id: 2,
    name: "Trà Sữa Trân Châu Đường Đen",
    price: 35000,
    category: "drink",
    image: "https://images.unsplash.com/photo-1558857563-b371033873b8?q=80&w=600&auto=format&fit=crop",
    description: "Sữa tươi thanh trùng kết hợp trân châu đường đen nấu chậm.",
    rating: 4.8
  },
  {
    id: 3,
    name: "Khô Gà Lá Chanh",
    price: 65000,
    category: "food",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=600&auto=format&fit=crop",
    description: "Khô gà cay nồng hương lá chanh, giòn rụm.",
    rating: 4.5
  },
  {
    id: 4,
    name: "Trà Đào Cam Sả",
    price: 30000,
    category: "drink",
    image: "https://images.unsplash.com/photo-1629237617933-c466432a188f?q=80&w=600&auto=format&fit=crop",
    description: "Giải nhiệt mùa hè với trà đào tươi mát, thêm cam sả thơm lừng.",
    rating: 4.7
  },
  {
    id: 5,
    name: "Cơm Cháy Chà Bông",
    price: 45000,
    category: "food",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=600&auto=format&fit=crop",
    description: "Cơm cháy đáy nồi giòn tan, ngập tràn chà bông.",
    rating: 4.6
  },
  {
    id: 6,
    name: "Trà Vải Hoa Hồng",
    price: 32000,
    category: "drink",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop",
    description: "Hương vị ngọt ngào, tinh tế từ vải thiều và hoa hồng.",
    rating: 4.3
  },
  {
    id: 7,
    name: "Mực Bento Thái Lan",
    price: 15000,
    category: "food",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop",
    description: "Cay xé lưỡi, vị mực đậm đà chuẩn Thái.",
    rating: 4.2
  },
  {
    id: 8,
    name: "Sữa Chua Uống Hạ Long",
    price: 20000,
    category: "drink",
    image: "https://images.unsplash.com/photo-1570698183204-6338b0fb609a?q=80&w=600&auto=format&fit=crop",
    description: "Sữa chua lên men tự nhiên, tốt cho tiêu hóa.",
    rating: 4.9
  },
  {
    id: 9,
    name: "Bánh Tráng Nướng Đà Lạt",
    price: 20000,
    category: "food",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop",
    description: "Pizza Việt Nam với trứng, hành, xúc xích nướng giòn.",
    rating: 4.8
  },
  {
    id: 10,
    name: "Trà Mãng Cầu Xiêm",
    price: 35000,
    category: "drink",
    image: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?q=80&w=600&auto=format&fit=crop",
    description: "Vị chua ngọt tự nhiên của mãng cầu tươi, giải khát cực đã.",
    rating: 4.6
  },
  {
    id: 11,
    name: "Chân Gà Sả Tắc",
    price: 55000,
    category: "food",
    image: "https://images.unsplash.com/photo-1616031201585-64d97c36a644?q=80&w=600&auto=format&fit=crop",
    description: "Chân gà rút xương ngâm sả tắc chua cay giòn sần sật.",
    rating: 4.7
  },
  {
    id: 12,
    name: "Matcha Đá Xay",
    price: 40000,
    category: "drink",
    image: "https://images.unsplash.com/photo-1582235940733-5c264f33b146?q=80&w=600&auto=format&fit=crop",
    description: "Bột trà xanh Nhật Bản xay nhuyễn với đá và sữa béo.",
    rating: 4.5
  },
  {
    id: 13,
    name: "Khoai Tây Lắc Phô Mai",
    price: 25000,
    category: "food",
    image: "https://images.unsplash.com/photo-1518015432673-c824c3e7f41e?q=80&w=600&auto=format&fit=crop",
    description: "Khoai tây chiên vàng rụm lắc đều với bột phô mai thơm lừng.",
    rating: 4.4
  },
  {
    id: 14,
    name: "Nem Chua Rán",
    price: 30000,
    category: "food",
    image: "https://images.unsplash.com/photo-1541529086526-db283c563270?q=80&w=600&auto=format&fit=crop",
    description: "Món ăn đường phố Hà Nội, giòn ngoài mềm trong.",
    rating: 4.6
  },
  {
    id: 15,
    name: "Tokbokki Phô Mai",
    price: 45000,
    category: "food",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=600&auto=format&fit=crop",
    description: "Bánh gạo Hàn Quốc dẻo dai sốt cay ngọt thêm phô mai kéo sợi.",
    rating: 4.9
  },
  {
    id: 16,
    name: "Trà Dâu Tằm Macchiato",
    price: 38000,
    category: "drink",
    image: "https://images.unsplash.com/photo-1606913084603-3e7702b01627?q=80&w=600&auto=format&fit=crop",
    description: "Vị dâu tằm chua ngọt kết hợp lớp kem phô mai béo mặn.",
    rating: 4.7
  },
  {
    id: 17,
    name: "Gà Rán Sốt Cay",
    price: 85000,
    category: "food",
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=600&auto=format&fit=crop",
    description: "Gà rán giòn tan phủ sốt cay nồng đậm đà hương vị.",
    rating: 4.8
  },
  {
    id: 18,
    name: "Mì Trộn Indomie Full Topping",
    price: 30000,
    category: "food",
    image: "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?q=80&w=600&auto=format&fit=crop",
    description: "Mì trộn muối ớt kèm trứng lòng đào, xúc xích và rau cải.",
    rating: 4.5
  },
  {
    id: 19,
    name: "Sinh Tố Bơ Cốt Dừa",
    price: 40000,
    category: "drink",
    image: "https://images.unsplash.com/photo-1632057967964-b863d0913982?q=80&w=600&auto=format&fit=crop",
    description: "Bơ sáp béo ngậy xay cùng cốt dừa tươi mát lạnh.",
    rating: 4.8
  },
  {
    id: 20,
    name: "Xiên Que Tự Chọn",
    price: 10000,
    category: "food",
    image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=600&auto=format&fit=crop",
    description: "Cá viên, bò viên, tôm viên chiên nước mắm thơm phức.",
    rating: 4.3
  },
  {
    id: 21,
    name: "Pizza Mini Hải Sản",
    price: 55000,
    category: "food",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop",
    description: "Pizza đế giòn size 15cm với tôm, mực và thanh cua.",
    rating: 4.6
  },
  {
    id: 22,
    name: "Nước Ép Ổi Hồng",
    price: 28000,
    category: "drink",
    image: "https://images.unsplash.com/photo-1546171753-97d7676e4602?q=80&w=600&auto=format&fit=crop",
    description: "Nước ép nguyên chất từ ổi hồng giàu vitamin C.",
    rating: 4.5
  }
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: "Top 5 Món Ăn Vặt Không Thể Bỏ Qua Năm Nay",
    excerpt: "Cùng điểm qua những món ăn vặt đang làm mưa làm gió trong giới trẻ...",
    date: "10/05/2024",
    image: "https://images.unsplash.com/photo-1529193591184-b1d580690408?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Cách Làm Trà Sữa Tại Nhà Ngon Như Ngoài Hàng",
    excerpt: "Bí quyết nấu trân châu mềm dai và pha trà sữa đậm vị...",
    date: "08/05/2024",
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Lợi Ích Của Các Loại Hạt Dinh Dưỡng",
    excerpt: "Ăn vặt nhưng vẫn healthy? Hãy thử ngay các loại hạt này...",
    date: "01/05/2024",
    image: "https://images.unsplash.com/photo-1505253758473-96b701d2cd03?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Review Chân Gà Sả Tắc - Món Nhậu Lai Rai",
    excerpt: "Chân gà giòn sần sật, chua cay mặn ngọt đủ vị, thích hợp cho những buổi tụ tập.",
    date: "20/04/2024",
    image: "https://images.unsplash.com/photo-1616031201585-64d97c36a644?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Trà Trái Cây - Xu Hướng Giải Nhiệt Mới",
    excerpt: "Sự kết hợp hoàn hảo giữa trà tươi và trái cây nhiệt đới đem lại cảm giác sảng khoái.",
    date: "15/04/2024",
    image: "https://images.unsplash.com/photo-1629237617933-c466432a188f?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Khám Phá Ẩm Thực Đường Phố Sài Gòn",
    excerpt: "Dạo quanh một vòng Sài Gòn và thưởng thức bánh tráng trộn, hủ tiếu gõ...",
    date: "10/04/2024",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 7,
    title: "Công Thức Làm Bánh Flan Béo Ngậy",
    excerpt: "Bánh flan mềm mịn, thơm mùi trứng sữa và caramel, món tráng miệng quốc dân.",
    date: "05/04/2024",
    image: "https://images.unsplash.com/photo-1550950158-d0d960d9f9dd?q=80&w=600&auto=format&fit=crop"
  }
];

export const BRANDS = [
  { id: 1, name: "Snack House", logo: "SH" },
  { id: 2, name: "MilkTea King", logo: "MK" },
  { id: 3, name: "VietFoods", logo: "VF" },
  { id: 4, name: "Yummy Zone", logo: "YZ" },
  { id: 5, name: "Healthy Bites", logo: "HB" },
  { id: 6, name: "Phuc Long", logo: "PL" },
  { id: 7, name: "Highlands", logo: "HL" },
  { id: 8, name: "Gong Cha", logo: "GC" },
  { id: 9, name: "Tocotoco", logo: "TC" },
  { id: 10, name: "Katinat", logo: "KT" },
  { id: 11, name: "Mixue", logo: "MX" },
  { id: 12, name: "Bánh Tráng Dì Ba", logo: "D3" }
];