import axios from "axios";
import {BASE_URL} from './Api'
import Cookie from 'cookie-universal'

const cookie=Cookie()

const token=cookie.get('token')

// Create axios instance
export const Axios=axios.create({
    baseURL:BASE_URL,
    headers:{
        Authorization:'Bearer '+token,
    }
})

// Add interceptor for mocking when backend is offline
Axios.interceptors.response.use(
  response => response,
  error => {
    // If backend is offline, provide mock responses
    if (!error.response) {
      console.log('Backend is offline, using mock data');
      
      // Mock login response
      if (error.config.url.includes('/api/users/login')) {
        return Promise.resolve({
          status: 200,
          data: {
            status: 200,
            message: "تم تسجيل الدخول بنجاح",
            data: {
              token: "mock-token-12345",
              permissions: [
                "DASHBOARD_READ",
                "AUCTION_READ", "AUCTION_WRITE",
                "CATEGORY_READ", "CATEGORY_WRITE",
                "MANUFACTURER_READ", "MANUFACTURER_WRITE",
                "BANK_READ", "BANK_WRITE",
                "LOCATION_READ", "LOCATION_WRITE",
                "ANNOUNCEMENT_READ", "ANNOUNCEMENT_WRITE",
                "CUSTOMER_READ", "CUSTOMER_WRITE",
                "SETTING_READ", "SETTING_WRITE",
                "FAQ_READ", "FAQ_WRITE",
                "FEEDBACK_READ", "FEEDBACK_WRITE",
                "ROLE_READ", "ROLE_WRITE",
                "USER_READ", "USER_WRITE"
              ],
              superAdmin: 1
            }
          }
        });
      }
      
      // Mock categories response
      if (error.config.url.includes('/api/categories')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              data: [
                { id: 1, nameAr: "فئة 1", nameEn: "Category 1" },
                { id: 2, nameAr: "فئة 2", nameEn: "Category 2" },
                { id: 3, nameAr: "فئة 3", nameEn: "Category 3" },
                { id: 4, nameAr: "فئة 4", nameEn: "Category 4" },
                { id: 5, nameAr: "فئة 5", nameEn: "Category 5" },
                { id: 6, nameAr: "فئة 6", nameEn: "Category 6" }
              ],
              totalElements: 6
            }
          }
        });
      }
      
      // Mock banks response
      if (error.config.url.includes('/api/bank/all') || error.config.url.includes('/api/banks')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              data: [
                { id: 1, nameAr: "بنك 1", nameEn: "Bank 1" },
                { id: 2, nameAr: "بنك 2", nameEn: "Bank 2" },
                { id: 3, nameAr: "بنك 3", nameEn: "Bank 3" },
                { id: 4, nameAr: "بنك 4", nameEn: "Bank 4" },
                { id: 5, nameAr: "بنك 5", nameEn: "Bank 5" },
                { id: 6, nameAr: "بنك 6", nameEn: "Bank 6" }
              ],
              totalElements: 6
            }
          }
        });
      }
      
      // Mock manufacturers response
      if (error.config.url.includes('/api/manufacturer')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              data: [
                { id: 1, name: "شركة 1" },
                { id: 2, name: "شركة 2" },
                { id: 3, name: "شركة 3" },
                { id: 4, name: "شركة 4" },
                { id: 5, name: "شركة 5" },
                { id: 6, name: "شركة 6" }
              ],
              totalElements: 6
            }
          }
        });
      }
      
      // Mock locations response
      if (error.config.url.includes('/api/locations')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              data: [
                { id: 1, nameAr: "موقع 1", nameEn: "Location 1", addressAr: "العنوان 1", addressEn: "Address 1" },
                { id: 2, nameAr: "موقع 2", nameEn: "Location 2", addressAr: "العنوان 2", addressEn: "Address 2" },
                { id: 3, nameAr: "موقع 3", nameEn: "Location 3", addressAr: "العنوان 3", addressEn: "Address 3" },
                { id: 4, nameAr: "موقع 4", nameEn: "Location 4", addressAr: "العنوان 4", addressEn: "Address 4" },
                { id: 5, nameAr: "موقع 5", nameEn: "Location 5", addressAr: "العنوان 5", addressEn: "Address 5" },
                { id: 6, nameAr: "موقع 6", nameEn: "Location 6", addressAr: "العنوان 6", addressEn: "Address 6" }
              ],
              totalElements: 6
            }
          }
        });
      }
      
      // Mock announcements response
      if (error.config.url.includes('/api/announcements')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              data: [
                { id: 1, nameAr: "إعلان 1", nameEn: "Announcement 1" },
                { id: 2, nameAr: "إعلان 2", nameEn: "Announcement 2" },
                { id: 3, nameAr: "إعلان 3", nameEn: "Announcement 3" },
                { id: 4, nameAr: "إعلان 4", nameEn: "Announcement 4" },
                { id: 5, nameAr: "إعلان 5", nameEn: "Announcement 5" },
                { id: 6, nameAr: "إعلان 6", nameEn: "Announcement 6" }
              ],
              totalElements: 6
            }
          }
        });
      }
      
      // Mock customers response
      if (error.config.url.includes('/api/customers')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              data: [
                { id: 1, name: "عميل 1", type: "فرد", nationalId: "1234567890", gsm: "0501234567", wallet: "1000" },
                { id: 2, name: "عميل 2", type: "شركة", nationalId: "0987654321", gsm: "0507654321", wallet: "2500" },
                { id: 3, name: "عميل 3", type: "فرد", nationalId: "1122334455", gsm: "0501122334", wallet: "500" },
                { id: 4, name: "عميل 4", type: "شركة", nationalId: "5566778899", gsm: "0505566778", wallet: "1500" },
                { id: 5, name: "عميل 5", type: "فرد", nationalId: "6677889900", gsm: "0506677889", wallet: "3000" },
                { id: 6, name: "عميل 6", type: "شركة", nationalId: "9988776655", gsm: "0509988776", wallet: "2000" }
              ],
              totalElements: 6
            }
          }
        });
      }
      
      // Mock roles response
      if (error.config.url.includes('/api/roles')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              data: [
                { id: 1, name: "مدير النظام" },
                { id: 2, name: "مدير المحتوى" },
                { id: 3, name: "موظف الدعم" },
                { id: 4, name: "مشرف المزادات" }
              ],
              totalElements: 4
            }
          }
        });
      }
      
      // Mock users response
      if (error.config.url.includes('/api/users') && !error.config.url.includes('/api/users/login') && !error.config.url.includes('/api/users/notifications')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              data: [
                { id: 1, name: "أحمد محمد", email: "ahmed@example.com", role: "مدير النظام" },
                { id: 2, name: "فاطمة علي", email: "fatima@example.com", role: "مدير المحتوى" },
                { id: 3, name: "سارة عبدالله", email: "sara@example.com", role: "موظف الدعم" },
                { id: 4, name: "خالد حسن", email: "khaled@example.com", role: "مشرف المزادات" }
              ],
              totalElements: 4
            }
          }
        });
      }
      
      // Mock faqs response
      if (error.config.url.includes('/api/faqs')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              data: [
                { id: 1, questionAr: "سؤال 1", questionEn: "Question 1", answerAr: "إجابة 1", answerEn: "Answer 1" },
                { id: 2, questionAr: "سؤال 2", questionEn: "Question 2", answerAr: "إجابة 2", answerEn: "Answer 2" },
                { id: 3, questionAr: "سؤال 3", questionEn: "Question 3", answerAr: "إجابة 3", answerEn: "Answer 3" }
              ],
              totalElements: 3
            }
          }
        });
      }
      
      // Mock feedback response
      if (error.config.url.includes('/api/feedback')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              data: [
                { id: 1, title: "ملاحظة 1", body: "هذه ملاحظة تجريبية 1" },
                { id: 2, title: "ملاحظة 2", body: "هذه ملاحظة تجريبية 2" },
                { id: 3, title: "ملاحظة 3", body: "هذه ملاحظة تجريبية 3" }
              ],
              totalElements: 3
            }
          }
        });
      }
      
      // Mock settings/about response
      if (error.config.url.includes('/api/settings/about')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              descriptionAr: "هذه معلومات تجريبية عن النظام باللغة العربية",
              descriptionEn: "This is sample information about the system in English"
            }
          }
        });
      }
      
      // Mock auctions responses
      if (error.config.url.includes('/api/auctions/live/details')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              category: { name: "سيارات" },
              manufacturer: { name: "BMW" },
              model: "X5",
              year: "2022",
              chassis: "WBX1234567890",
              engine: "2.0L Turbo",
              fuel: "بنزين",
              insuranceValue: "150000",
              openValue: "250000",
              currentValue: "275000",
              openedDate: "2023-06-15",
              biddersCount: 24,
              medias: ["/static/media/bmw.09f1d9d9.png"],
              status: "OPEN",
              cylinders: "4",
              duration: 1800,
              closedDate: "2023-06-15T15:30:00"
            }
          }
        });
      }
      
      if (error.config.url.includes('/api/auctions/history')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              totalPages: 1,
              data: [
                { 
                  id: 1, 
                  category: "سيارات", 
                  manufacturer: "تويوتا", 
                  model: "كامري 2020", 
                  currentValue: "55000", 
                  biddersCount: 12, 
                  startDate: "2023-05-01", 
                  closedDate: "2023-05-05", 
                  status: 2, 
                  winner: { name: "أحمد محمد", nationalId: "1234567890", type: "فرد", bidValue: "55000", bidDate: "2023-05-05 14:30" } 
                },
                { 
                  id: 2, 
                  category: "دراجات نارية", 
                  manufacturer: "هوندا", 
                  model: "CBR 600", 
                  currentValue: "17000", 
                  biddersCount: 8, 
                  startDate: "2023-04-15", 
                  closedDate: "2023-04-20", 
                  status: 2, 
                  winner: { name: "سارة عبدالله", nationalId: "0987654321", type: "فرد", bidValue: "17000", bidDate: "2023-04-20 10:15" } 
                },
                { 
                  id: 3, 
                  category: "شاحنات", 
                  manufacturer: "نيissan", 
                  model: "فرونتر 2019", 
                  currentValue: "42000", 
                  biddersCount: 5, 
                  startDate: "2023-03-10", 
                  closedDate: "2023-03-15", 
                  status: 2, 
                  winner: { name: "شركة الإمارات للتجارة", nationalId: "1122334455", type: "شركة", bidValue: "42000", bidDate: "2023-03-15 16:45" } 
                }
              ]
            }
          }
        });
      }
      
      if (error.config.url.includes('/api/auctions/upcoming')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              totalPages: 1,
              data: [
                { id: 1, category: "سيارات", manufacturer: "تويوتا", model: "كامري 2020", openValue: "50000" },
                { id: 2, category: "دراجات نارية", manufacturer: "هوندا", model: "CBR 600", openValue: "15000" },
                { id: 3, category: "شاحنات", manufacturer: "نيissan", model: "فرونتر 2019", openValue: "40000" },
                { id: 4, category: "سيارات", manufacturer: "مرسيدس", model: "C200 2021", openValue: "80000" },
                { id: 5, category: "مركبات أخرى", manufacturer: "فورد", model: "فوكس 2018", openValue: "25000" },
                { id: 6, category: "سيارات", manufacturer: "BMW", model: "320i 2020", openValue: "70000" }
              ]
            }
          }
        });
      }
      
      if (error.config.url.includes('/api/auctions') && error.config.url.includes('/status')) {
        return Promise.resolve({
          status: 200,
          data: {
            status: 1,
            message: "تم تحديث الحالة بنجاح"
          }
        });
      }
      
      // Mock dashboard responses
      if (error.config.url.includes('/api/dashboard/cards')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: {
              users: 1247,
              activeUsers: 856,
              auctions: 142,
              salesAuctions: 98
            }
          }
        });
      }
      
      if (error.config.url.includes('/api/dashboard/daily_sales')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: [
              { day: "الاثنين", value: 1200000 },
              { day: "الثلاثاء", value: 1900000 },
              { day: "الأربعاء", value: 1500000 },
              { day: "الخميس", value: 2200000 },
              { day: "الجمعة", value: 1800000 },
              { day: "السبت", value: 2500000 },
              { day: "الأحد", value: 2100000 }
            ]
          }
        });
      }
      
      if (error.config.url.includes('/api/dashboard/category') && error.config.url.includes('/daily_sales')) {
        return Promise.resolve({
          status: 200,
          data: {
            data: [
              { day: "يناير", value: 650000 },
              { day: "فبراير", value: 590000 },
              { day: "مارس", value: 800000 },
              { day: "أبريل", value: 810000 },
              { day: "مايو", value: 560000 },
              { day: "يونيو", value: 550000 },
              { day: "يوليو", value: 400000 }
            ]
          }
        });
      }
    }
    
    return Promise.reject(error);
  }
);