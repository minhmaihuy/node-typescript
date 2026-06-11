/**
 * WORKSHOP PHẦN 1: TYPESCRIPT CƠ BẢN VÀ NÂNG CAO
 * ------------------------------------------------
 * Hướng dẫn chạy: npx ts-node index.ts
 */

// 1. Basic Types
const isWorkshop: boolean = true;
const workshopName: string = 'TypeScript & NestJS';
const durationHours: number = 4;

console.log(`\n--- 1. BASIC TYPES ---`);
console.log(`Chào mừng đến với ${workshopName} (${durationHours} giờ)`);

// 2. Interfaces & Types
interface User {
  id: number;
  name: string;
  email: string;
  role?: 'ADMIN' | 'USER'; // Optional property, Union Type
}

const user1: User = {
  id: 1,
  name: 'Nguyen Van A',
  email: 'a@gmail.com',
  role: 'ADMIN'
};

console.log(`\n--- 2. INTERFACES ---`);
console.log('User 1:', user1);

// 3. Classes và Access Modifiers
class ProductService {
  private products: string[] = []; // Chỉ truy cập được bên trong class

  public addProduct(product: string) {
    this.products.push(product);
  }

  public getProducts(): string[] {
    return this.products;
  }
}

console.log(`\n--- 3. CLASSES ---`);
const service = new ProductService();
service.addProduct('Laptop');
service.addProduct('Phone');
console.log('Products:', service.getProducts());

// 4. Generics (Tái sử dụng code)
function wrapInArray<T>(item: T): T[] {
  return [item];
}

console.log(`\n--- 4. GENERICS ---`);
console.log(wrapInArray<number>(100)); // [100]
console.log(wrapInArray<string>('Hello')); // ['Hello']

// 5. Decorators (Rất quan trọng cho Nest.js)
// Để chạy decorator, cần bật "experimentalDecorators": true trong tsconfig.json
function LogClass(constructor: Function) {
  console.log(`[Decorator] Class ${constructor.name} được khởi tạo.`);
}

function LogMethod(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  const originalMethod = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`[Decorator] Đang gọi hàm ${propertyKey} với tham số:`, args);
    return originalMethod.apply(this, args);
  };
}

@LogClass
class PaymentService {
  @LogMethod
  processPayment(amount: number) {
    console.log(`Thực hiện thanh toán: $${amount}`);
  }
}

console.log(`\n--- 5. DECORATORS ---`);
const payment = new PaymentService();
payment.processPayment(50);
