// Add your real links in the "link" field. An empty link shows no button.
// [id, kind, name, explanation, features, tech, link, demo steps]
export const projects = [
  ['customer', 'app', 'Customer app', 'The shopping app where patients and families order generic medicines from home.', ['JWT login with saved session', 'Search, categories and product details', 'Razorpay and PayPal checkout', 'Live order tracking and push notifications'], 'Flutter · GetX · Laravel', '', ['Search medicine', 'Add to cart', 'Pay', 'Order confirmed ✓']],
  ['vendor', 'app', 'Vendor app', 'The pharmacy’s dashboard for stock, orders and money.', ['Instant new-order alert', 'Accept, pack and mark ready', 'Inventory updates', 'Earnings and payout history'], 'Flutter · FCM · REST', '', ['New order 🔔', 'Accept', 'Packing', 'Ready ✓']],
  ['delivery', 'app', 'Delivery partner app', 'Takes each order from the pharmacy to the customer’s door.', ['Accept assigned orders', 'Live GPS location', 'Google Maps navigation', 'Status through Firebase Realtime Database'], 'Flutter · Google Maps · Firebase', '', ['Order assigned', 'Picked up', 'On the way 📍', 'Delivered ✓']],
  ['portal', 'web', 'Vendor portal with AI bill upload', 'Vendors upload a bill photo and Google AI fills the inventory form, so they type far less.', ['One-click bill upload', 'AI reads the bill', 'Review before saving', 'Stock and order management'], 'Laravel · Google AI', '', ['Upload bill', 'AI reading', 'Form filled', 'Stock saved ✓']],
  ['website', 'web', 'Customer website', 'A React version of the store, synced with the app.', ['Same products as the app', 'Shared cart and orders', 'Shared account', 'Responsive pages'], 'React · Laravel APIs', 'https://gogeneric.co.in', ['Browse', 'Cart', 'Checkout', 'Order placed ✓']],
  ['admin', 'web', 'Admin panel', 'One dashboard that runs the whole platform.', ['Customers, vendors and riders', 'Catalog, pricing and promotions', 'Order monitoring', 'Payments and payouts'], 'Laravel · MySQL', '', ['Orders', 'Vendors', 'Riders', 'Payouts']],
  ['streakeye', 'app', 'StreakEye', 'A field-workforce app for staff who work outside the office. They mark attendance with a selfie and GPS, and managers see where the team is and how tasks are going.', ['Role-based login', 'Camera and GPS attendance at check-in and check-out', 'Task assignment and status', 'Employee locations on Google Maps'], 'Flutter · Laravel · MySQL · Google Maps', '', ['Selfie', 'Location', 'Check in', 'Present ✓']],
  ['crm', 'web', 'Singhania Med CRM', 'The company’s internal tool for managing its team. Team records, calling, attendance and live in and out location are kept in one place.', ['Team data management', 'Calling from the CRM', 'Attendance records', 'Live in and out location tracking'], 'React · Laravel · MySQL', '', ['Team', 'Calls', 'Attendance', 'Locations']],
  ['multivendor', 'app', 'MultiVendor E-Commerce', 'A multi-vendor marketplace app that is still in progress.', ['Multiple sellers', 'GetX state management', 'Clean Architecture'], 'Flutter · GetX · Laravel', '', ['Pick store', 'Add item', 'Checkout', 'In progress']],
]

// eVital: add the real details here when ready.
projects.splice(3, 0, ['evital', 'app', 'eVital Patient', 'Patient mobile application. Case study details will be added soon.', [], '', '', ['Details coming soon']])

// Media: video: '/assets/projects/project-01/video/demo.mp4', poster, shots: ['/assets/.../1.jpg']
// folder = the project-0N folder number for the six mobile apps.
export const extra = {
  customer: { folder: 1, video: '', poster: '', shots: [], challenge: 'Ordering medicines from home and knowing where the order is.', how: 'Flutter with GetX and clean architecture, Laravel REST APIs with JWT, Razorpay and PayPal, Google Maps tracking and FCM.' },
  vendor: { folder: 2, video: '', poster: '', shots: [], challenge: 'Pharmacies need to see orders instantly and keep stock correct.', how: 'Flutter app on Laravel REST APIs, FCM order alerts and refresh-token sessions.' },
  delivery: { folder: 3, video: '', poster: '', shots: [], challenge: 'Keeping customer and pharmacy updated while the order travels.', how: 'Live GPS sent to the backend, Google Maps navigation and Firebase Realtime Database status.' },
  evital: { folder: 4, video: '', poster: '', shots: [] },
  streakeye: { folder: 5, video: '', poster: '', shots: [], challenge: 'Recording attendance and location for staff working in the field.', how: 'Flutter with camera, GPS and Google Maps on a Laravel and MySQL backend.' },
  multivendor: { folder: 6, video: '', poster: '', shots: [], challenge: 'Selling from several vendors in one app.', how: 'Flutter, GetX, Clean Architecture and Laravel. In progress.' },
}
