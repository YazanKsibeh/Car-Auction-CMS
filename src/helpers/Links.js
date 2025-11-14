export const Links = [
    {
      name: "لوحة التحكم",
      path: "/dashboard/actions",
      permission:['DASHBOARD_READ']
    },
    {
      name: "  المزادات",
      path: "/dashboard/auctions",
      permission:['AUCTION_READ','AUCTION_WRITE']
    },
 
    {
      name: "الاعلانات و المواقع",
      path: "/dashboard/locations",
      permission:['LOCATION_READ','LOCATION_WRITE','ANNOUNCEMENT_READ','ANNOUNCEMENT_WRITE']
    },
    {
      name: "فئات السيارات",
      path: "/dashboard/categories",
      permission:['CATEGORY_READ','CATEGORY_WRITE']
    },
    {
      name: "الشركات المصنعة",
      path: "/dashboard/manufacturers",
      permission:['MANUFACTURER_READ','MANUFACTURER_WRITE']
    },
    {
      name: "البنوك ",
      path: "/dashboard/banks",
      permission:['BANK_READ','BANK_WRITE']
    },
    {
      name: "الحسابات",
      path: "/dashboard/customers",
      permission: ["CUSTOMER_READ", "CUSTOMER_WRITE"],
    },
    {
      name: "الدعم",
      path: "/dashboard/settings",
      permission: ["SETTING_READ", "SETTING_WRITE",'FEEDBACK_READ','FEEDBACK_WRITE','FAQ_WRITE','FAQ_READ'],
    },
    {
      name: "إدارة المستخدمين ",
      path: "/dashboard/role",
      permission: ["ROLE_READ", "ROLE_WRITE",'USER_READ','USER_WRITE']
    },
  ];
  