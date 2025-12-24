export type Restaurant = {
    id: string;
    name: string;
    tags: string[];
    image: string;
    prepTime: string;
};

export type Location = {
    id: string;
    name: string;
};

export type MenuItem = {
    id: string;
    name: string;
    price: number;
    description: string;
};

export const RESTAURANTS: Restaurant[] = [
    { id: 'smoked', name: 'Smoked', tags: ['Grills', 'Burgers'], image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80', prepTime: '15-20 min' },
    { id: 'delicias', name: 'Delicias', tags: ['Pastries', 'Continental'], image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=500&q=80', prepTime: '10-15 min' },
    { id: 'cherrys', name: 'Cherry’s Kitchen', tags: ['Rice', 'Stews'], image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80', prepTime: '20-30 min' },
    { id: 'zulky', name: 'Zulky’s Cafe', tags: ['Snacks', 'Drinks'], image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=500&q=80', prepTime: '5-10 min' },
    { id: 'pizza360', name: 'Pizza 360', tags: ['Pizza', 'Italian'], image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80', prepTime: '25-35 min' },
    { id: 'dotcafe', name: 'Dot Cafe', tags: ['Coffee', 'Sandwiches'], image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80', prepTime: '10-20 min' },
    { id: 'yammy', name: 'Yammy Food', tags: ['Local', 'Swallow'], image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80', prepTime: '20-30 min' },
    { id: 'trayblazers', name: 'Tray Blazers', tags: ['Fast Food'], image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=500&q=80', prepTime: '15-25 min' },
    { id: 'suya17', name: 'Suya 17', tags: ['Suya', 'Grills'], image: 'https://images.unsplash.com/photo-1529193591184-b1d580690dd0?w=500&q=80', prepTime: '30-40 min' },
    { id: 'freeny', name: 'Freeny’s', tags: ['Smoothies', 'Wraps'], image: 'https://images.unsplash.com/photo-1505253758473-96b701d2cd03?w=500&q=80', prepTime: '10-15 min' },
    { id: 'streetfood', name: 'Street Food', tags: ['Indomie', 'Egg'], image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=500&q=80', prepTime: '10-20 min' },
    { id: 'wsauce', name: 'W Sauce', tags: ['Pasta', 'Wings'], image: 'https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=500&q=80', prepTime: '20-30 min' },
    { id: 'bchops', name: 'B’s Chops and Grills', tags: ['Chops', 'Finger Food'], image: 'https://images.unsplash.com/photo-1606756612445-31294865fc2b?w=500&q=80', prepTime: '15-25 min' },
    { id: 'plates', name: 'Plates and Perks', tags: ['Full Meals'], image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80', prepTime: '20-30 min' },
];

export const LOCATIONS: Location[] = [
    { id: 'boys_hostel', name: 'Boys’ Hostel' },
    { id: 'girls_hostel', name: 'Girls’ Hostel' },
    { id: 'congo', name: 'Congo' },
    { id: 'ubangi', name: 'Ubangi' },
    { id: 'limpopo', name: 'Limpopo' },
    { id: 'library', name: 'Library' },
    { id: 'volta', name: 'Volta' },
    { id: 'student_center', name: 'Student Center' },
    { id: 'niger', name: 'Niger' },
    { id: 'nile_house', name: 'Nile House' },
    { id: 'car_park', name: 'Car Park' },
    { id: 'love_garden', name: 'Love Garden' },
    { id: 'football', name: 'Football Pitch' },
    { id: 'basketball', name: 'Basketball Court' },
    { id: 'clinic', name: 'Clinic' },
];

export const MOCK_MENU: MenuItem[] = [
    { id: '1', name: 'Chicken & Chips', price: 2500, description: 'Crispy fried chicken with seasoned french fries.' },
    { id: '2', name: 'Beef Burger', price: 3000, description: 'Juicy beef patty with cheese, lettuce and our special sauce.' },
    { id: '3', name: 'Jollof Rice & Beef', price: 2000, description: 'Smoky party jollof with tender beef chunks.' },
    { id: '4', name: 'Fried Rice & Chicken', price: 2200, description: 'Classic fried rice with grilled chicken.' },
    { id: '5', name: 'Meat Pie', price: 500, description: 'Rich meaty filling in a buttery crust.' },
];
