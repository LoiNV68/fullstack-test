// Khởi tạo dữ liệu
class Student {
  constructor(name, math, physics, chemistry) {
    this.name = name;
    this.score = { math, physics, chemistry };
  }
}

const students = [
  new Student("Nguyen Van A", 10, 9, 8),
  new Student("Tran Van B", 8, 8, 8),
  new Student("Le Van C", 7, 9, 8),
];

// Hàm tính điểm trung bình
function getAverage(student) {
  const scores = Object.values(student.score);
  const total = scores.reduce((sum, value) => sum + value, 0);
  return total / scores.length;
}

// Hàm so sánh
function compareStudents(a, b) {
  const avgA = getAverage(a);
  const avgB = getAverage(b);


  if (avgA !== avgB) {
    return avgB - avgA;
  }


  return a.name.localeCompare(b.name);
}


function sort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    if (compareStudents(arr[i], pivot) < 0) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }

  return [
    ...sort(left),
    pivot,
    ...sort(right)
  ];
}

// Sort dữ liệu
const sortedStudents = sort(students);
console.log("Sorted:", sortedStudents);


function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const avg = getAverage(arr[mid]);

    if (avg === target) {
      return arr[mid];
    }


    if (avg < target) {
      right = mid - 1; 
    } else {
      left = mid + 1;  
    }
  }

  return null;
}

// Tìm học sinh có điểm trung bình bằng 8
const result = binarySearch(sortedStudents, 8);
console.log(result);


`
Câu 1:
  Dependency Injection là một design pattern. Là không để một class tự khởi tạo các object mà nó cần. 
  Các object này sẽ được tạo từ bên ngoài rồi inject vào class thông qua Constructor, Method hoặc Property( chủ yếu dùng constructor).
Giúp:
- Dễ bảo trì
- Dễ mở rộng hệ thống
- Dễ test

Cách dùng trong .NET Core

1. đăng ký Service 
2. inject vào constructor với 3 lifetime
    AddTransient - Mỗi lần gọi tạo mới
    AddScoped - Chung trong một request
    AddSingleton - Chỉ tạo một lần

NET framework có hỗ trợ trực tiếp Dependency Injection, nếu có, cách sử dụng như thế nào? nếu không, có cách nào để xử lý không?

.NET Framework hỗ trợ DI nhưng muốn tự quản lý như .NET core thì phải cài nuget, thư viện ngoài

3. Làm thế nào để tối ưu tốc độ truy vấn khi lưu trữ dữ liệu sự kiện hàng ngày trong SQL với 10 triệu bản ghi mỗi ngày? 
- Đánh index
- partition theo thời gian
- dùng Caching như redis,..
- không select * chỉ lấy nhưng field cần thiết
- dùng kiến trúc CQRS 
- phân trang


`