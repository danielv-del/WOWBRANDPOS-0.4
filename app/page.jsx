'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  Menu, Search, Bell, UserCircle, ChevronDown, ShoppingBag, Truck, Utensils,
  Pizza, Beef, Soup, Sandwich, Salad, Coffee, CakeSlice, Baby, Package,
  Plus, Minus, X, CreditCard, Banknote, Gift, Keyboard, MoreHorizontal,
  Printer, RefreshCw, Settings, Volume2, Timer, CheckCircle2, FileText,
  ChefHat, Users, BarChart3, ClipboardList, BadgeDollarSign, Save, RotateCcw,
  Trash2
} from 'lucide-react'

const STORAGE_KEY = 'wow-pos-orange-pug-ui-v7'
const LOGO = '/pug-only-logo.png'

const defaultMenu = [
  { id: 101, name: 'Mozzarella Sticks', category: 'Appetizers', price: 8.99, stock: 80, cost: 2.75, prepMinutes: 7, image: '🧀', modifiers: 'Marinara, Ranch, Extra Sauce, No Sauce, Extra Crispy' },
  { id: 102, name: 'Buffalo Wings', category: 'Appetizers', price: 11.99, stock: 100, cost: 4.25, prepMinutes: 12, image: '🍗', modifiers: 'Mild, Medium, Hot, BBQ, Garlic Parm, Ranch, Blue Cheese, Extra Crispy' },
  { id: 103, name: 'Loaded Nachos', category: 'Appetizers', price: 10.99, stock: 75, cost: 3.80, prepMinutes: 8, image: '🧀', modifiers: 'Add Chicken, Add Steak, No Jalapenos, Extra Cheese, Sour Cream Side, Guacamole Side' },
  { id: 104, name: 'Fried Calamari', category: 'Appetizers', price: 13.99, stock: 45, cost: 5.10, prepMinutes: 10, image: '🦑', modifiers: 'Marinara, Lemon, Spicy Sauce, Extra Crispy, No Pepper' },
  { id: 105, name: 'Garlic Bread', category: 'Appetizers', price: 5.99, stock: 80, cost: 1.20, prepMinutes: 6, image: '🥖', modifiers: 'Extra Butter, Cheese, Marinara Side, No Garlic, Well Done' },
  { id: 201, name: 'Classic Burger', category: 'Burgers', price: 12.99, stock: 90, cost: 4.25, prepMinutes: 12, image: '🍔', modifiers: 'Rare, Medium Rare, Medium, Medium Well, Well Done, No Onion, No Tomato, No Lettuce, Add Cheese, Add Bacon' },
  { id: 202, name: 'Bacon Cheeseburger', category: 'Burgers', price: 15.99, stock: 80, cost: 5.60, prepMinutes: 13, image: '🍔', modifiers: 'Rare, Medium Rare, Medium, Medium Well, Well Done, Extra Bacon, No Bacon, Add Avocado, No Pickles' },
  { id: 203, name: 'Mushroom Swiss Burger', category: 'Burgers', price: 14.99, stock: 70, cost: 5.10, prepMinutes: 13, image: '🍔', modifiers: 'Rare, Medium Rare, Medium, Medium Well, Well Done, Extra Mushrooms, No Mushrooms, No Swiss' },
  { id: 204, name: 'Veggie Burger', category: 'Burgers', price: 12.49, stock: 60, cost: 3.70, prepMinutes: 11, image: '🍔', modifiers: 'No Onion, No Tomato, Add Avocado, Vegan Cheese, Gluten Free Bun' },
  { id: 301, name: 'Chicken Sandwich', category: 'Sandwiches', price: 12.49, stock: 85, cost: 4.00, prepMinutes: 10, image: '🥪', modifiers: 'Grilled, Crispy, Buffalo, No Lettuce, No Tomato, Add Cheese, Add Bacon' },
  { id: 302, name: 'Philly Cheesesteak', category: 'Sandwiches', price: 13.99, stock: 65, cost: 5.00, prepMinutes: 11, image: '🥪', modifiers: 'American, Provolone, Whiz, No Onions, Extra Onions, Add Peppers, Mushrooms' },
  { id: 303, name: 'Turkey Club', category: 'Sandwiches', price: 11.99, stock: 70, cost: 3.90, prepMinutes: 8, image: '🥪', modifiers: 'White Toast, Wheat Toast, No Bacon, Extra Bacon, Mayo Side, No Tomato' },
  { id: 304, name: 'Italian Sub', category: 'Sandwiches', price: 12.99, stock: 60, cost: 4.25, prepMinutes: 8, image: '🥪', modifiers: 'Oil Vinegar, Mayo, Hot Peppers, No Onion, Extra Provolone, Toasted' },
  { id: 401, name: 'Cheese Pizza', category: 'Pizza', price: 12.99, stock: 60, cost: 4.25, prepMinutes: 16, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Regular Crust, Thin Crust, Gluten Free, Extra Cheese, Light Sauce' },
  { id: 402, name: 'Pepperoni Pizza', category: 'Pizza', price: 14.99, stock: 60, cost: 5.10, prepMinutes: 16, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Regular Crust, Thin Crust, Gluten Free, Extra Pepperoni, Extra Cheese' },
  { id: 403, name: 'Veggie Pizza', category: 'Pizza', price: 14.99, stock: 60, cost: 5.00, prepMinutes: 16, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Regular Crust, Thin Crust, Gluten Free, No Olives, Extra Peppers' },
  { id: 404, name: 'BBQ Chicken Pizza', category: 'Pizza', price: 15.99, stock: 50, cost: 5.80, prepMinutes: 17, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Extra BBQ, No Onion, Extra Chicken' },
  { id: 405, name: 'Meat Lovers Pizza', category: 'Pizza', price: 16.99, stock: 50, cost: 6.20, prepMinutes: 18, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Extra Meat, Well Done, Light Sauce' },
  { id: 406, name: 'Hawaiian Pizza', category: 'Pizza', price: 14.99, stock: 50, cost: 5.10, prepMinutes: 16, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", No Pineapple, Extra Ham' },
  { id: 407, name: 'Buffalo Chicken Pizza', category: 'Pizza', price: 15.99, stock: 50, cost: 5.75, prepMinutes: 17, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Ranch Drizzle, Blue Cheese, Extra Buffalo' },
  { id: 408, name: 'White Garlic Pizza', category: 'Pizza', price: 14.99, stock: 50, cost: 5.30, prepMinutes: 16, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Extra Garlic, No Ricotta' },
  { id: 409, name: 'Margherita Pizza', category: 'Pizza', price: 13.99, stock: 50, cost: 4.90, prepMinutes: 15, image: '🍕', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Extra Basil, Light Sauce' },
  { id: 410, name: 'Create Your Own Pizza', category: 'Pizza', price: 0.00, stock: 999, cost: 0, prepMinutes: 16, image: '🐶', modifiers: 'Small 10", Medium 12", Large 14", X-Large 16", Regular Crust, Thin Crust, Gluten Free, Extra Cheese, Sausage, Mushrooms, Green Peppers, Onions, Black Olives' },
  { id: 501, name: 'Chicken Alfredo', category: 'Entrees', price: 17.99, stock: 60, cost: 6.10, prepMinutes: 16, image: '🍝', modifiers: 'Add Broccoli, Extra Sauce, Light Sauce, Gluten Free Pasta, No Parmesan' },
  { id: 502, name: 'Chicken Parm Dinner', category: 'Entrees', price: 18.99, stock: 55, cost: 6.50, prepMinutes: 18, image: '🍝', modifiers: 'Pasta, Fries, Salad, Extra Sauce, No Cheese' },
  { id: 503, name: 'Grilled Salmon', category: 'Entrees', price: 22.99, stock: 35, cost: 9.25, prepMinutes: 17, image: '🐟', modifiers: 'Rare, Medium, Well Done, Lemon Butter, No Butter, Rice, Vegetables' },
  { id: 504, name: 'Steak Frites', category: 'Entrees', price: 24.99, stock: 35, cost: 10.50, prepMinutes: 20, image: '🥩', modifiers: 'Rare, Medium Rare, Medium, Medium Well, Well Done, No Fries, Side Salad' },
  { id: 505, name: 'Shrimp Scampi', category: 'Entrees', price: 21.99, stock: 35, cost: 8.80, prepMinutes: 16, image: '🍤', modifiers: 'Extra Garlic, Light Garlic, Gluten Free Pasta, No Parmesan, Add Broccoli' },
  { id: 601, name: 'Caesar Salad', category: 'Salads', price: 10.99, stock: 70, cost: 3.25, prepMinutes: 6, image: '🥗', modifiers: 'Add Chicken, Add Shrimp, No Croutons, Dressing Side, Extra Dressing' },
  { id: 602, name: 'Greek Salad', category: 'Salads', price: 11.99, stock: 70, cost: 3.75, prepMinutes: 6, image: '🥗', modifiers: 'Add Chicken, No Olives, No Feta, Dressing Side, Extra Feta' },
  { id: 603, name: 'House Salad', category: 'Salads', price: 8.99, stock: 80, cost: 2.70, prepMinutes: 5, image: '🥗', modifiers: 'Ranch, Italian, Balsamic, No Tomato, No Onion, Dressing Side' },
  { id: 701, name: 'French Fries', category: 'Sides', price: 4.99, stock: 150, cost: 1.10, prepMinutes: 5, image: '🍟', modifiers: 'No Salt, Extra Crispy, Cheese, Bacon, Ranch' },
  { id: 702, name: 'Onion Rings', category: 'Sides', price: 5.99, stock: 100, cost: 1.60, prepMinutes: 6, image: '🧅', modifiers: 'Extra Crispy, Ranch, BBQ, No Sauce' },
  { id: 703, name: 'Side Salad', category: 'Sides', price: 5.99, stock: 80, cost: 1.75, prepMinutes: 4, image: '🥗', modifiers: 'Ranch, Italian, Balsamic, No Tomato, Dressing Side' },
  { id: 704, name: 'Mac & Cheese', category: 'Sides', price: 6.99, stock: 70, cost: 2.00, prepMinutes: 7, image: '🧀', modifiers: 'Add Bacon, Extra Cheese, No Breadcrumbs, Side Portion' },
  { id: 801, name: 'Kids Nuggets', category: 'Kids Menu', price: 7.99, stock: 80, cost: 2.10, prepMinutes: 8, image: '🍗', modifiers: 'Fries, Applesauce, Ranch, BBQ, Honey Mustard' },
  { id: 802, name: 'Kids Pasta', category: 'Kids Menu', price: 7.99, stock: 70, cost: 1.90, prepMinutes: 8, image: '🍝', modifiers: 'Butter, Marinara, Alfredo, No Cheese, Add Meatball' },
  { id: 803, name: 'Kids Burger', category: 'Kids Menu', price: 8.99, stock: 60, cost: 2.80, prepMinutes: 9, image: '🍔', modifiers: 'Cheese, No Bun, Ketchup, Fries, Fruit Cup' },
  { id: 901, name: 'Bottle Water', category: 'Drinks', price: 2.00, stock: 200, cost: 0.35, prepMinutes: 1, image: '💧', modifiers: 'Cold, Room Temp' },
  { id: 902, name: 'Soda', category: 'Drinks', price: 3.00, stock: 200, cost: 0.45, prepMinutes: 1, image: '🥤', modifiers: 'Coke, Diet Coke, Sprite, Ginger Ale, No Ice, Light Ice, Extra Ice' },
  { id: 903, name: 'Coffee', category: 'Drinks', price: 3.25, stock: 150, cost: 0.55, prepMinutes: 3, image: '☕', modifiers: 'Regular, Decaf, Cream, Sugar, Oat Milk, Almond Milk' },
  { id: 904, name: 'Iced Tea', category: 'Drinks', price: 3.25, stock: 150, cost: 0.55, prepMinutes: 2, image: '🥤', modifiers: 'Sweet, Unsweet, Lemon, No Ice, Light Ice' },
  { id: 1001, name: 'Chocolate Cake', category: 'Desserts', price: 7.99, stock: 30, cost: 2.15, prepMinutes: 4, image: '🍰', modifiers: 'Whipped Cream, Ice Cream, No Whip, Extra Chocolate' },
  { id: 1002, name: 'Cheesecake', category: 'Desserts', price: 7.99, stock: 30, cost: 2.25, prepMinutes: 4, image: '🍰', modifiers: 'Strawberry, Chocolate, Plain, Whipped Cream' },
  { id: 1003, name: 'Ice Cream Sundae', category: 'Desserts', price: 6.99, stock: 40, cost: 1.80, prepMinutes: 4, image: '🍨', modifiers: 'Vanilla, Chocolate, Strawberry, Sprinkles, No Whip' }
]

const defaultState = {
  menu: defaultMenu,
  categories: ['Pizza','Appetizers','Burgers','Sandwiches','Entrees','Salads','Sides','Desserts','Drinks','Kids Menu'],
  employees: [
    { id: 1, name: 'Manager', pin: '1111', role: 'Manager', sales: 0, tips: 0 },
    { id: 2, name: 'Server', pin: '2222', role: 'Server', sales: 0, tips: 0 }
  ],
  tables: ['T1','T2','T3','BAR'].map(id=>({id,status:'Available'})),
  orders: [],
  payments: [],
  refunds: [],
  kitchenTickets: [],
  completedKitchenTickets: [],
  customers: [],
  cashLog: [],
  selectedCustomer: null,
  reportSettings: { showSales: true, showOrders: true, showKitchen: true, showPayments: true },
  settings: {
    restaurantName: 'WOW Restaurant POS',
    taxRate: 0.0825,
    nonCashAdjustmentRate: 0.04,
    redAlertGraceMinutes: 5,
    receiptFooter: 'Thanks for choosing WOW.'
  }
}

const money = n => Number(n || 0).toLocaleString('en-US',{style:'currency',currency:'USD'})
const uid = p => `${p}-${Date.now().toString().slice(-5)}`

const mods = item => String(item.modifiers || '').split(',').map(x=>x.trim()).filter(Boolean)

function getModifierGroups(item){
  const name = String(item.name || '').toLowerCase()
  const category = String(item.category || '').toLowerCase()

  const group = (title, type, required, options) => ({ title, type, required, options })

  const baseSides = [
    { name: 'Fries', price: 0 },
    { name: 'Side Salad', price: 1.50 },
    { name: 'Onion Rings', price: 2.00 },
    { name: 'Fruit Cup', price: 1.50 },
    { name: 'No Side', price: 0 }
  ]

  if(category === 'pizza'){
    return [
      group('Size', 'single', true, [
        { name: 'Small 10"', price: -2.00 },
        { name: 'Medium 12"', price: 0 },
        { name: 'Large 14"', price: 2.00 },
        { name: 'X-Large 16"', price: 4.00 }
      ]),
      group('Crust', 'single', true, [
        { name: 'Regular Crust', price: 0 },
        { name: 'Thin Crust', price: 0 },
        { name: 'Gluten Free Crust', price: 2.50 },
        { name: 'Cauliflower Crust', price: 3.00 }
      ]),
      group('Sauce', 'single', false, [
        { name: 'Regular Sauce', price: 0 },
        { name: 'Light Sauce', price: 0 },
        { name: 'Extra Sauce', price: 0.75 },
        { name: 'No Sauce', price: 0 },
        { name: 'BBQ Sauce', price: 0.75 },
        { name: 'Buffalo Sauce', price: 0.75 }
      ]),
      group('Cheese', 'single', false, [
        { name: 'Regular Cheese', price: 0 },
        { name: 'Light Cheese', price: 0 },
        { name: 'Extra Cheese', price: 1.50 },
        { name: 'No Cheese', price: 0 },
        { name: 'Vegan Cheese', price: 2.00 }
      ]),
      group('Toppings', 'multi', false, [
        { name: 'Pepperoni', price: 1.50 },
        { name: 'Sausage', price: 1.50 },
        { name: 'Bacon', price: 1.75 },
        { name: 'Mushrooms', price: 1.25 },
        { name: 'Green Peppers', price: 1.00 },
        { name: 'Onions', price: 1.00 },
        { name: 'Black Olives', price: 1.00 },
        { name: 'Jalapeños', price: 1.00 },
        { name: 'Chicken', price: 2.50 }
      ]),
      group('Preparation', 'multi', false, [
        { name: 'Well Done', price: 0 },
        { name: 'Light Bake', price: 0 },
        { name: 'Cut in Squares', price: 0 },
        { name: 'Do Not Cut', price: 0 }
      ])
    ]
  }

  if(category === 'burgers'){
    return [
      group('Temperature', 'single', true, [
        { name: 'Rare', price: 0 },
        { name: 'Medium Rare', price: 0 },
        { name: 'Medium', price: 0 },
        { name: 'Medium Well', price: 0 },
        { name: 'Well Done', price: 0 }
      ]),
      group('Cheese', 'single', false, [
        { name: 'American', price: 0.75 },
        { name: 'Cheddar', price: 0.75 },
        { name: 'Swiss', price: 0.75 },
        { name: 'Pepper Jack', price: 0.75 },
        { name: 'No Cheese', price: 0 }
      ]),
      group('Toppings', 'multi', false, [
        { name: 'Lettuce', price: 0 },
        { name: 'Tomato', price: 0 },
        { name: 'Onion', price: 0 },
        { name: 'Pickles', price: 0 },
        { name: 'Bacon', price: 1.75 },
        { name: 'Avocado', price: 2.00 },
        { name: 'Mushrooms', price: 1.25 },
        { name: 'Fried Egg', price: 1.50 }
      ]),
      group('Sauces', 'multi', false, [
        { name: 'Ketchup', price: 0 },
        { name: 'Mayo', price: 0 },
        { name: 'Mustard', price: 0 },
        { name: 'BBQ', price: 0 },
        { name: 'Chipotle Aioli', price: 0.50 },
        { name: 'Sauce on Side', price: 0 }
      ]),
      group('Side Choice', 'single', false, baseSides)
    ]
  }

  if(category === 'sandwiches'){
    return [
      group('Bread', 'single', true, [
        { name: 'White Roll', price: 0 },
        { name: 'Wheat Roll', price: 0 },
        { name: 'Wrap', price: 0.50 },
        { name: 'Gluten Free Roll', price: 1.50 }
      ]),
      group('Preparation', 'single', false, [
        { name: 'Toasted', price: 0 },
        { name: 'Not Toasted', price: 0 },
        { name: 'Cut in Half', price: 0 },
        { name: 'Do Not Cut', price: 0 }
      ]),
      group('Add Ons', 'multi', false, [
        { name: 'American Cheese', price: 0.75 },
        { name: 'Provolone', price: 0.75 },
        { name: 'Bacon', price: 1.75 },
        { name: 'Avocado', price: 2.00 },
        { name: 'Extra Meat', price: 3.00 },
        { name: 'Hot Peppers', price: 0.50 }
      ]),
      group('Remove Items', 'multi', false, [
        { name: 'No Lettuce', price: 0 },
        { name: 'No Tomato', price: 0 },
        { name: 'No Onion', price: 0 },
        { name: 'No Mayo', price: 0 },
        { name: 'No Pickles', price: 0 }
      ]),
      group('Side Choice', 'single', false, baseSides)
    ]
  }

  if(category === 'appetizers'){
    if(name.includes('wing')){
      return [
        group('Wing Sauce', 'single', true, [
          { name: 'Mild', price: 0 },
          { name: 'Medium', price: 0 },
          { name: 'Hot', price: 0 },
          { name: 'BBQ', price: 0 },
          { name: 'Garlic Parmesan', price: 0 },
          { name: 'Honey Sriracha', price: 0.50 }
        ]),
        group('Dressing', 'single', false, [
          { name: 'Ranch', price: 0 },
          { name: 'Blue Cheese', price: 0 },
          { name: 'No Dressing', price: 0 },
          { name: 'Extra Dressing', price: 0.75 }
        ]),
        group('Preparation', 'multi', false, [
          { name: 'Extra Crispy', price: 0 },
          { name: 'Sauce on Side', price: 0 },
          { name: 'All Flats', price: 1.50 },
          { name: 'All Drums', price: 1.50 }
        ])
      ]
    }
    return [
      group('Sauce Choice', 'single', false, [
        { name: 'Marinara', price: 0 },
        { name: 'Ranch', price: 0 },
        { name: 'BBQ', price: 0 },
        { name: 'Honey Mustard', price: 0 },
        { name: 'No Sauce', price: 0 }
      ]),
      group('Add Ons', 'multi', false, [
        { name: 'Extra Sauce', price: 0.75 },
        { name: 'Extra Cheese', price: 1.50 },
        { name: 'Add Chicken', price: 3.00 },
        { name: 'Add Steak', price: 4.00 }
      ]),
      group('Preparation', 'multi', false, [
        { name: 'Extra Crispy', price: 0 },
        { name: 'Lightly Cooked', price: 0 },
        { name: 'Sauce on Side', price: 0 }
      ])
    ]
  }

  if(category === 'entrees'){
    return [
      group('Protein Temperature', 'single', name.includes('steak') || name.includes('salmon'), [
        { name: 'Rare', price: 0 },
        { name: 'Medium Rare', price: 0 },
        { name: 'Medium', price: 0 },
        { name: 'Medium Well', price: 0 },
        { name: 'Well Done', price: 0 }
      ]),
      group('Side Choice', 'single', false, [
        { name: 'Pasta', price: 0 },
        { name: 'Fries', price: 0 },
        { name: 'Rice', price: 0 },
        { name: 'Vegetables', price: 0 },
        { name: 'Side Salad', price: 1.50 }
      ]),
      group('Sauce / Prep', 'multi', false, [
        { name: 'Extra Sauce', price: 0.75 },
        { name: 'Light Sauce', price: 0 },
        { name: 'Sauce on Side', price: 0 },
        { name: 'No Parmesan', price: 0 },
        { name: 'Add Broccoli', price: 2.00 },
        { name: 'Gluten Free Pasta', price: 2.50 }
      ])
    ]
  }

  if(category === 'salads'){
    return [
      group('Protein', 'single', false, [
        { name: 'No Protein', price: 0 },
        { name: 'Add Grilled Chicken', price: 4.00 },
        { name: 'Add Crispy Chicken', price: 4.00 },
        { name: 'Add Shrimp', price: 6.00 },
        { name: 'Add Salmon', price: 8.00 }
      ]),
      group('Dressing', 'single', true, [
        { name: 'Caesar', price: 0 },
        { name: 'Ranch', price: 0 },
        { name: 'Italian', price: 0 },
        { name: 'Balsamic', price: 0 },
        { name: 'Blue Cheese', price: 0 },
        { name: 'Dressing on Side', price: 0 }
      ]),
      group('Remove Items', 'multi', false, [
        { name: 'No Croutons', price: 0 },
        { name: 'No Tomato', price: 0 },
        { name: 'No Onion', price: 0 },
        { name: 'No Cheese', price: 0 }
      ]),
      group('Extras', 'multi', false, [
        { name: 'Extra Dressing', price: 0.75 },
        { name: 'Extra Cheese', price: 1.00 },
        { name: 'Avocado', price: 2.00 }
      ])
    ]
  }

  if(category === 'sides'){
    return [
      group('Preparation', 'multi', false, [
        { name: 'No Salt', price: 0 },
        { name: 'Extra Crispy', price: 0 },
        { name: 'Lightly Cooked', price: 0 }
      ]),
      group('Add Ons', 'multi', false, [
        { name: 'Cheese', price: 1.00 },
        { name: 'Bacon', price: 1.50 },
        { name: 'Gravy', price: 1.00 },
        { name: 'Ranch', price: 0.50 },
        { name: 'BBQ', price: 0.50 }
      ])
    ]
  }

  if(category === 'kids menu'){
    return [
      group('Side Choice', 'single', true, [
        { name: 'Fries', price: 0 },
        { name: 'Applesauce', price: 0 },
        { name: 'Fruit Cup', price: 1.00 },
        { name: 'Side Salad', price: 1.00 }
      ]),
      group('Drink Choice', 'single', false, [
        { name: 'No Drink', price: 0 },
        { name: 'Apple Juice', price: 1.00 },
        { name: 'Milk', price: 1.00 },
        { name: 'Chocolate Milk', price: 1.00 },
        { name: 'Kids Soda', price: 1.00 }
      ]),
      group('Sauce', 'multi', false, [
        { name: 'Ketchup', price: 0 },
        { name: 'Ranch', price: 0 },
        { name: 'BBQ', price: 0 },
        { name: 'Honey Mustard', price: 0 }
      ])
    ]
  }

  if(category === 'drinks'){
    return [
      group('Drink Options', 'multi', false, [
        { name: 'No Ice', price: 0 },
        { name: 'Light Ice', price: 0 },
        { name: 'Extra Ice', price: 0 },
        { name: 'Lemon', price: 0 },
        { name: 'Refill', price: 0 }
      ]),
      group('Milk / Coffee Options', 'multi', false, [
        { name: 'Cream', price: 0 },
        { name: 'Sugar', price: 0 },
        { name: 'Oat Milk', price: 0.75 },
        { name: 'Almond Milk', price: 0.75 },
        { name: 'Decaf', price: 0 }
      ])
    ]
  }

  if(category === 'desserts'){
    return [
      group('Dessert Add Ons', 'multi', false, [
        { name: 'Whipped Cream', price: 0.75 },
        { name: 'Vanilla Ice Cream', price: 2.00 },
        { name: 'Chocolate Sauce', price: 0.75 },
        { name: 'Caramel Sauce', price: 0.75 },
        { name: 'Sprinkles', price: 0.50 }
      ]),
      group('Preparation', 'single', false, [
        { name: 'As Is', price: 0 },
        { name: 'Warm It Up', price: 0 },
        { name: 'To Go', price: 0 }
      ])
    ]
  }

  return mods(item).length ? [
    group('Options', 'multi', false, mods(item).map(name => ({ name, price: 0 })))
  ] : []
}

function getTotals(cart, settings){
  const subtotal = cart.reduce((s,i)=>s+(Number(i.price)*Number(i.qty)),0)
  const cashTax = subtotal * Number(settings.taxRate || 0)
  const cashTotal = subtotal + cashTax
  const nonCashAdjustment = subtotal * Number(settings.nonCashAdjustmentRate || 0)
  const nonCashTax = (subtotal + nonCashAdjustment) * Number(settings.taxRate || 0)
  const nonCashTotal = subtotal + nonCashAdjustment + nonCashTax
  return { subtotal, cashTax, tax: cashTax, cashTotal, preTipTotal: cashTotal, total: cashTotal, nonCashAdjustment, nonCashTax, nonCashTotal }
}

export default function Home(){
  const [state,setState]=useState(defaultState)
  const [loaded,setLoaded]=useState(false)
  const [view,setView]=useState('Register')
  const [cart,setCart]=useState([])
  const [category,setCategory]=useState('Pizza')
  const [qty,setQty]=useState(1)
  const [search,setSearch]=useState('')
  const [drawer,setDrawer]=useState(false)
  const [modifierItem,setModifierItem]=useState(null)
  const [paymentOpen,setPaymentOpen]=useState(false)
  const [receipt,setReceipt]=useState(null)
  const [employeeId,setEmployeeId]=useState(1)
  const [toast,setToast]=useState('')

  useEffect(()=>{try{const saved=localStorage.getItem(STORAGE_KEY); if(saved)setState(JSON.parse(saved))}catch{} setLoaded(true)},[])
  useEffect(()=>{if(loaded)localStorage.setItem(STORAGE_KEY,JSON.stringify(state))},[state,loaded])

  const employee=state.employees.find(e=>e.id===Number(employeeId)) || state.employees[0]
  const totals=getTotals(cart,state.settings)
  const items=useMemo(()=>state.menu.filter(i=>(i.category===category || category==='All') && i.name.toLowerCase().includes(search.toLowerCase())),[state.menu,category,search])
  const sales=state.payments.reduce((s,p)=>s+p.total,0)
  const tips=state.payments.reduce((s,p)=>s+Number(p.tip||0),0)

  function patch(obj){setState(prev=>({...prev,...obj}))}
  function notify(m){setToast(m);setTimeout(()=>setToast(''),2200)}

  function addItem(item, chosenModifier=null, finalPrice=null, customQty=null){
    if(getModifierGroups(item).length && chosenModifier===null){setModifierItem(item);return}
    const price = item.price === 0 && finalPrice===null ? Number(prompt('Enter custom price','0')||0) : Number(finalPrice ?? item.price)
    const lineQty = Number(customQty || qty || 1)
    const modifierText = Array.isArray(chosenModifier) ? chosenModifier.filter(Boolean).join(', ') : (chosenModifier || '')
    const line={...item,price,qty:lineQty,lineId:uid('L'),selectedModifier:modifierText}
    const existing=cart.find(x=>x.id===line.id && x.selectedModifier===line.selectedModifier && x.price===line.price)
    if(existing)setCart(cart.map(x=>x.lineId===existing.lineId?{...x,qty:x.qty+lineQty}:x))
    else setCart([...cart,line])
    setModifierItem(null)
  }

  function updateQty(lineId,delta){setCart(cart.map(i=>i.lineId===lineId?{...i,qty:Math.max(0,i.qty+delta)}:i).filter(i=>i.qty>0))}
  function sendKitchen(sourceCart=cart, paymentId=null){
    if(!sourceCart.length)return
    const ticket={id:uid('K'),paymentId,items:sourceCart,table:'DINE IN',server:employee.name,status:'New',createdAt:new Date().toISOString(),targetMinutes:Math.max(...sourceCart.map(i=>Number(i.prepMinutes||10)),10)}
    patch({kitchenTickets:[ticket,...state.kitchenTickets]})
  }
  function saveOrder(){if(!cart.length)return notify('Add items first');patch({orders:[{id:uid('ORD'),items:cart,total:totals.total,createdAt:new Date().toISOString()},...state.orders]});notify('Order saved')}
  function payNow(tender='Cash'){
    if(!cart.length)return notify('No order to pay')
    const isCash = tender === 'Cash'
    const paymentTotal = isCash ? totals.cashTotal : totals.nonCashTotal
    const paymentTax = isCash ? totals.cashTax : totals.nonCashTax
    const payment={
      id:uid('PAY'),items:cart,paymentMode:tender,server:employee.name,
      subtotal:totals.subtotal,tax:paymentTax,cashTotal:totals.cashTotal,
      nonCashAdjustment:isCash ? 0 : totals.nonCashAdjustment,
      nonCashTotal:totals.nonCashTotal,preTipTotal:paymentTotal,total:paymentTotal,
      tip:0,tipStatus:'Pending',
      dualPricingNotice:'Cash Discount Program: listed cash price is available for cash payments. Non-cash payments include a clearly disclosed non-cash adjustment.',
      createdAt:new Date().toISOString()
    }
    const ticket={id:uid('K'),paymentId:payment.id,items:cart,table:'DINE IN',server:employee.name,status:'New',createdAt:new Date().toISOString(),targetMinutes:Math.max(...cart.map(i=>Number(i.prepMinutes||10)),10)}
    patch({payments:[payment,...state.payments],kitchenTickets:[ticket,...state.kitchenTickets],employees:state.employees.map(e=>e.id===employee.id?{...e,sales:Number(e.sales||0)+payment.total}:e)})
    setReceipt(payment);setCart([]);setPaymentOpen(false);notify('Paid and sent to kitchen')
  }

  return <div className="h-screen overflow-hidden bg-[#fff4ed] text-[#1b1512]">
    {toast&&<div className="fixed right-5 top-5 z-[100] rounded-2xl bg-[#1b1512] px-5 py-3 text-white shadow-xl">{toast}</div>}
    {drawer&&<Drawer view={view} setView={setView} close={()=>setDrawer(false)} />}
    {modifierItem&&<ModifierModal item={modifierItem} close={()=>setModifierItem(null)} addItem={addItem}/>}
    {paymentOpen&&<PaymentScreen cart={cart} totals={totals} close={()=>setPaymentOpen(false)} payNow={payNow}/>}
    {receipt&&<ReceiptModal payment={receipt} close={()=>setReceipt(null)} settings={state.settings}/>}

    <div className="h-full">
      <TopBar view={view} search={search} setSearch={setSearch} openDrawer={()=>setDrawer(true)} employee={employee} sales={sales} tips={tips}/>
      {view==='Register'&&<RegisterScreen {...{state,cart,setCart,category,setCategory,qty,setQty,items,totals,addItem,updateQty,saveOrder,sendKitchen,setPaymentOpen}}/>}
      {view==='Kitchen'&&<KitchenScreen state={state} patch={patch}/>}
      {view==='Orders'&&<OrdersScreen state={state} setCart={setCart} setView={setView}/>}
      {view==='Inventory'&&<InventoryScreen state={state} patch={patch}/>}
      {view==='Employees'&&<EmployeesScreen state={state}/>}
      {view==='Reports'&&<ReportsScreen state={state}/>}
      {view==='Settings'&&<SettingsScreen state={state} patch={patch}/>}
    </div>
  </div>
}

function TopBar({view,search,setSearch,openDrawer,employee,sales,tips}){
  return <div className="h-20 bg-gradient-to-r from-[#f4512c] via-[#ff6338] to-[#ff7a48] text-white shadow-xl">
    <div className="flex h-full items-center gap-4 px-5">
      <button onClick={openDrawer} className="rounded-2xl p-2 hover:bg-white/15"><Menu className="h-7 w-7"/></button>
      <img src={LOGO} alt="WOW pug logo" className="h-16 w-16 rounded-2xl bg-white/20 object-cover shadow" />
      <div className="mr-6">
        <div className="text-4xl font-black tracking-tight">WOW <span className="text-lg align-top">POS</span></div>
        <div className="-mt-1 text-sm font-bold text-white/85">{view}</div>
      </div>
      <ServiceToggle/>
      <div className="ml-auto flex w-[360px] items-center gap-2 rounded-2xl bg-white px-4 py-3 text-slate-500 shadow-inner">
        <Search className="h-5 w-5"/>
        <input className="w-full bg-transparent" placeholder="Search items" value={search} onChange={e=>setSearch(e.target.value)}/>
      </div>
      <button onClick={()=>alert("Notifications demo: 3 open alerts")} className="relative rounded-2xl bg-white/15 p-3"><Bell className="h-6 w-6"/><span className="absolute -right-1 -top-1 rounded-full bg-red-600 px-2 text-xs">3</span></button>
      <button className="flex items-center gap-2 rounded-2xl bg-white/15 px-3 py-3"><UserCircle className="h-6 w-6"/>{employee?.name}<ChevronDown className="h-4 w-4"/></button>
    </div>
  </div>
}

function ServiceToggle(){
  const [mode,setMode]=useState('Dine In')
  const opts=[['Dine In',ShoppingBag],['Take Out',Package],['Delivery',Truck]]
  return <div className="flex rounded-2xl bg-white p-1 text-[#1b1512] shadow">
    {opts.map(([o,Icon])=><button key={o} onClick={()=>setMode(o)} className={`flex items-center gap-2 rounded-xl px-5 py-3 font-bold ${mode===o?'bg-[#fff0e9] text-[#f4512c]':'text-[#1b1512]'}`}><Icon className="h-4 w-4"/>{o}</button>)}
  </div>
}

function RegisterScreen({state,cart,setCart,category,setCategory,qty,setQty,items,totals,addItem,updateQty,saveOrder,sendKitchen,setPaymentOpen}){
  const quick=[totals.cashTotal,Math.ceil(totals.cashTotal/10)*10,50]
  return <div className="grid h-[calc(100vh-80px)] grid-cols-[330px_190px_1fr] gap-2 p-2">
    <aside className="flex min-h-0 flex-col overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-xl">
      <div className="flex h-14 items-center justify-between border-b bg-white px-4">
        <b className="text-lg">Current Order</b><span className="text-[#f4512c] font-black">#{1007}</span><MoreHorizontal/>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {cart.length===0&&<div className="p-6 text-center text-slate-400">No items yet</div>}
        {cart.map(i=><div key={i.lineId} className="border-b p-4">
          <div className="flex justify-between gap-2"><div><b>{i.qty}</b><span className="ml-4 font-black">{i.name}</span><div className="ml-8 mt-1 text-sm leading-snug text-slate-500">{i.selectedModifier}</div></div><b>{money(i.qty*i.price)}</b></div>
          <div className="mt-2 flex justify-end gap-3 text-sm"><button onClick={()=>updateQty(i.lineId,-1)}>-</button><button onClick={()=>updateQty(i.lineId,1)}>+</button><button onClick={()=>setCart(cart.filter(x=>x.lineId!==i.lineId))}><Trash2 className="h-4 w-4"/></button></div>
        </div>)}
      </div>
      <div className="shrink-0 border-t bg-white p-3">
        <button onClick={()=>{const name=prompt("Customer name"); if(name) alert("Customer selected: "+name)}} className="mb-2 rounded-xl border border-orange-200 px-3 py-1.5 text-xs font-bold text-[#f4512c]">+ Add Customer</button>
        <Line l="Cash Subtotal" v={money(totals.subtotal)}/>
        <Line l="Cash Tax" v={money(totals.cashTax)}/>
        <Line l="Cash Total" v={money(totals.cashTotal)} bold orange/>
        <Line l="Non-Cash Adj." v={money(totals.nonCashAdjustment)}/>
        <Line l="Card/Non-Cash Total" v={money(totals.nonCashTotal)} bold/>
        <button onClick={()=>setPaymentOpen(true)} className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#f4512c] px-2 py-2.5 text-xs font-black text-white shadow-lg hover:bg-[#df4024]">Pay Cash {money(totals.cashTotal)} / Card {money(totals.nonCashTotal)} →</button>
        <div className="mt-1.5 grid grid-cols-4 gap-1">{quick.map((v,i)=><button key={i} onClick={()=>setPaymentOpen(true)} className="rounded-xl border bg-[#fff7f2] py-1.5 text-xs font-bold">{money(v)}</button>)}<button onClick={()=>setPaymentOpen(true)} className="rounded-xl border bg-[#fff7f2] py-1.5 text-xs font-bold">Custom</button></div>
        <button onClick={saveOrder} className="mt-1 w-full rounded-xl border py-1.5 text-xs font-bold">Save</button>
        <button onClick={()=>sendKitchen()} className="mt-1 w-full rounded-xl border border-[#f4512c] py-1.5 text-xs font-bold text-[#f4512c]">Send Kitchen</button>
      </div>
    </aside>

    <aside className="overflow-auto rounded-3xl border border-orange-200 bg-white p-3 shadow-xl">
      {state.categories.map(c=>{
        const iconMap={Pizza:Pizza,Burgers:Beef,Appetizers:Soup,Salads:Salad,Sandwiches:Sandwich,Entrees:Utensils,Sides:Package,Desserts:CakeSlice,Drinks:Coffee,'Kids Menu':Baby}
        const Icon=iconMap[c]||Package
        return <button key={c} onClick={()=>setCategory(c)} className={`mb-2 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left font-bold ${category===c?'border border-[#f4512c] bg-[#fff0e9] text-[#f4512c]':'hover:bg-orange-50'}`}><Icon className="h-5 w-5"/>{c}</button>
      })}
    </aside>

    <main className="overflow-hidden rounded-3xl border border-orange-200 bg-white shadow-xl">
      <div className="flex h-16 items-center gap-4 border-b bg-white px-6">
        <b>QTY</b>{[1,2,3,4,5,6,7,8,9,10].map(n=><button key={n} onClick={()=>setQty(n)} className={`h-10 w-12 rounded-xl font-bold ${qty===n?'bg-[#f4512c] text-white':'border bg-white'}`}>{n}</button>)}<button className="rounded-xl border px-5 py-2 font-bold">Custom</button>
      </div>
      <div className="grid grid-cols-4 gap-4 overflow-auto p-6">
        {items.map((item,idx)=><button key={item.id} onClick={()=>addItem(item)} className={`group overflow-hidden rounded-2xl border bg-white text-left shadow transition hover:-translate-y-1 hover:border-[#f4512c] hover:shadow-xl ${idx===1?'ring-2 ring-[#f4512c]':''}`}>
          <div className="grid h-32 place-items-center bg-gradient-to-br from-[#fff0e9] to-[#ffd6c7] text-7xl">{item.image==='🐶'?<img src={LOGO} alt="pug" className="h-full w-full object-cover"/>:item.image}</div>
          <div className="p-4"><div className="font-black">{item.name}</div><div className="mt-3 font-black text-[#f4512c]">{item.price?money(item.price):'$0.00+'}</div></div>
        </button>)}
      </div>
    </main>
  </div>
}


function ModifierModal({item,close,addItem}){
  const groups = getModifierGroups(item)
  const initialSelections = {}
  groups.forEach((g, idx) => {
    if(g.type === 'single'){
      const firstFree = g.options.find(o => Number(o.price || 0) === 0) || g.options[0]
      initialSelections[idx] = firstFree ? firstFree.name : ''
    } else {
      initialSelections[idx] = []
    }
  })

  const [selections,setSelections] = useState(initialSelections)
  const [q,setQ] = useState(1)
  const [note,setNote] = useState('')

  function toggleOption(groupIndex, option){
    const group = groups[groupIndex]
    if(group.type === 'single'){
      setSelections({...selections,[groupIndex]:option.name})
    } else {
      const current = Array.isArray(selections[groupIndex]) ? selections[groupIndex] : []
      const exists = current.includes(option.name)
      setSelections({...selections,[groupIndex]: exists ? current.filter(x=>x!==option.name) : [...current, option.name]})
    }
  }

  function selectedNames(){
    const names = []
    groups.forEach((g, idx) => {
      const selected = selections[idx]
      if(Array.isArray(selected)) names.push(...selected)
      else if(selected) names.push(selected)
    })
    if(note.trim()) names.push(`Note: ${note.trim()}`)
    return names
  }

  function modifierPrice(){
    let total = 0
    groups.forEach((g, idx) => {
      const selected = selections[idx]
      g.options.forEach(o => {
        if(Array.isArray(selected) && selected.includes(o.name)) total += Number(o.price || 0)
        if(!Array.isArray(selected) && selected === o.name) total += Number(o.price || 0)
      })
    })
    return total
  }

  const finalPrice = Math.max(0, Number(item.price || 0) + modifierPrice())
  const totalPrice = finalPrice * q

  return (
    <div className="fixed inset-0 z-[80] grid place-items-end bg-black/40">
      <div className="relative flex h-[86vh] w-full flex-col rounded-t-3xl border-t-4 border-[#f4512c] bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b p-5">
          <button onClick={close} className="rounded-xl border p-2"><X/></button>
          <div className="text-center">
            <h2 className="text-2xl font-black">{item.name}</h2>
            <div className="text-sm text-[#f4512c]">Select modifiers individually</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black">{money(finalPrice)}</div>
            <div className="text-xs text-slate-500">each</div>
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-auto p-5">
          <div className="grid gap-5 lg:grid-cols-2">
            {groups.map((g, groupIndex)=>
              <div key={g.title} className="rounded-3xl border bg-[#fffaf7] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <b className="text-sm uppercase">{g.title}</b>
                    <div className="text-xs text-slate-500">{g.type === 'single' ? 'Choose one' : 'Choose any'} {g.required ? '· Required' : ''}</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {g.options.map(option => {
                    const selected = Array.isArray(selections[groupIndex])
                      ? selections[groupIndex].includes(option.name)
                      : selections[groupIndex] === option.name
                    return (
                      <button
                        type="button"
                        key={option.name}
                        onClick={()=>toggleOption(groupIndex, option)}
                        className={`flex min-h-14 items-center justify-between rounded-2xl border px-3 py-3 text-left text-sm font-bold transition ${selected ? 'border-[#f4512c] bg-[#fff0e9] text-[#f4512c] shadow' : 'bg-white hover:border-[#f4512c]'}`}
                      >
                        <span className="flex items-center gap-2">
                          <span className={`grid h-5 w-5 place-items-center rounded ${g.type==='single' ? 'rounded-full' : 'rounded-md'} border ${selected ? 'border-[#f4512c] bg-[#f4512c] text-white' : 'border-slate-300'}`}>
                            {selected ? '✓' : ''}
                          </span>
                          {option.name}
                        </span>
                        {Number(option.price || 0) !== 0 && <span>{option.price > 0 ? '+' : ''}{money(option.price)}</span>}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="mt-5 rounded-3xl border bg-white p-4">
            <b className="text-sm uppercase">Special Instructions</b>
            <textarea
              className="mt-3 h-24 w-full rounded-2xl border p-3"
              placeholder="Example: allergy, sauce on side, no seasoning..."
              value={note}
              onChange={e=>setNote(e.target.value)}
            />
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-4 border-t bg-white p-5">
          <button onClick={()=>setQ(Math.max(1,q-1))} className="rounded-xl border px-5 py-3"><Minus/></button>
          <b className="text-xl">{q}</b>
          <button onClick={()=>setQ(q+1)} className="rounded-xl border px-5 py-3"><Plus/></button>
          <div className="ml-3 text-sm text-slate-500">
            {selectedNames().length ? selectedNames().join(' · ') : 'No modifiers selected'}
          </div>
          <button
            onClick={()=>addItem({...item}, selectedNames(), finalPrice, q)}
            className="ml-auto rounded-2xl bg-[#f4512c] px-10 py-4 text-xl font-black text-white"
          >
            Add to Order {money(totalPrice)}
          </button>
        </div>
      </div>
    </div>
  )
}

function Section({title,children}){return <div><b className="text-sm uppercase">{title}</b><div className="mt-3 grid grid-cols-4 gap-3">{children}</div></div>}
function Option({text,selected,onClick}){return <button onClick={onClick} className={`rounded-xl border px-4 py-3 text-left ${selected?'border-[#f4512c] bg-[#fff0e9] text-[#f4512c]':'bg-white'}`}>{text}</button>}

function PaymentScreen({cart,totals,close,payNow}){
  const [split,setSplit]=useState(false)
  return <div className="fixed inset-0 z-[70] bg-white">
    <div className="flex h-16 items-center border-b px-5"><button onClick={close}>‹ Back to Register</button><b className="mx-auto text-xl">Payment</b><span className="text-sm">Order #{1007}</span></div>
    <div className="grid h-[calc(100%-64px)] grid-cols-[320px_1fr]">
      <aside className="border-r bg-[#fff7f2] p-8"><div className="text-slate-500">Total Due</div><div className="text-5xl font-black text-[#f4512c]">{money(totals.cashTotal)}</div><div className="mt-1 text-sm font-bold">Cash Price</div><div className="mt-4 rounded-xl bg-white p-3 text-sm"><b>Card / Non-Cash:</b> {money(totals.nonCashTotal)}<br/><span>Includes disclosed non-cash adjustment.</span></div><label className="mt-8 flex gap-3"><input type="checkbox" checked={split} onChange={e=>setSplit(e.target.checked)} className="accent-[#f4512c]"/>Split Payment</label><Line l="Cash Remaining" v={money(totals.cashTotal)} bold/><Line l="Card Remaining" v={money(totals.nonCashTotal)} bold/></aside>
      <main className="p-10">
        {!split?<div className="grid max-w-xl grid-cols-2 gap-8"><button onClick={()=>payNow('Card')} className="rounded-3xl border bg-[#fff7f2] p-12 text-center shadow hover:border-[#f4512c]"><CreditCard className="mx-auto mb-5 h-16 w-16 text-[#f4512c]"/><b>Card</b><div className="mt-2 text-sm">Tap, Insert or Swipe<br/>{money(totals.nonCashTotal)}</div></button><button onClick={()=>payNow('Cash')} className="rounded-3xl border bg-[#fff7f2] p-12 text-center shadow hover:border-[#f4512c]"><Banknote className="mx-auto mb-5 h-16 w-16 text-green-600"/><b>Cash</b><div className="mt-2 text-sm">Cash Discount Price<br/>{money(totals.cashTotal)}</div></button></div>:<SplitPayment totals={totals} payNow={payNow}/>}
        <div className="mt-10 grid max-w-xl grid-cols-3 gap-3"><button onClick={()=>alert("Gift card payment demo")} className="rounded-xl border p-4"><Gift className="mx-auto"/>Gift Card</button><button onClick={()=>payNow("Manual Card")} className="rounded-xl border p-4"><Keyboard className="mx-auto"/>Manual Card Entry</button><button onClick={()=>alert("Other payment selected")} className="rounded-xl border p-4">Other Payment</button></div>
        <button onClick={close} className="absolute bottom-6 left-[350px] right-6 rounded-xl border border-[#f4512c] py-4 font-bold text-[#f4512c]">Cancel Payment</button>
      </main>
    </div>
  </div>
}

function SplitPayment({totals,payNow}){const[ways,setWays]=useState(3);return <div className="max-w-xl"><div className="text-center"><b>{ways} Way Split Amount</b><div className="text-5xl">{money(totals.preTipTotal/ways)}</div></div><div className="mt-8 grid grid-cols-3 gap-3">{[2,3,4,5,6].map(n=><button key={n} onClick={()=>setWays(n)} className={`rounded-xl border p-5 font-bold ${ways===n?'bg-[#f4512c] text-white':''}`}>{n} Ways</button>)}<button className="col-span-3 rounded-xl border p-5">Custom</button></div><button onClick={()=>payNow('Split Payment')} className="mt-12 w-full rounded-xl bg-[#f4512c] py-4 font-black text-white">Pay Split Non-Cash</button></div>}


function KitchenScreen({state,patch}){
  const [now,setNow]=useState(Date.now())
  const [filter,setFilter]=useState('All')
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[])

  const tickets = filter==='All' ? state.kitchenTickets : state.kitchenTickets.filter(k=>k.status===filter)

  function secs(k){return Math.max(0,Math.floor((now-new Date(k.createdAt).getTime())/1000))}
  function fmt(k){const s=secs(k),m=Math.floor(s/60);return `${m}:${String(s%60).padStart(2,'0')}`}
  function mins(k){return secs(k)/60}
  function target(k){return Number(k.targetMinutes||10)}
  function label(k){
    if(mins(k)>=target(k)+Number(state.settings.redAlertGraceMinutes||5)) return 'Too Long'
    if(mins(k)>=target(k)) return 'Over Target'
    return k.status || 'New'
  }
  function cls(k){
    if(label(k)==='Too Long') return 'border-red-500 bg-red-100'
    if(label(k)==='Over Target') return 'border-orange-500 bg-orange-100'
    if(k.status==='Ready') return 'border-green-500 bg-green-100'
    if(k.status==='In Progress') return 'border-yellow-500 bg-yellow-100'
    return 'border-orange-100 bg-white'
  }
  function update(k,status){patch({kitchenTickets:state.kitchenTickets.map(x=>x.id===k.id?{...x,status}:x)})}
  function complete(k){
    patch({
      kitchenTickets:state.kitchenTickets.filter(x=>x.id!==k.id),
      completedKitchenTickets:[{...k,status:'Completed',completedAt:new Date().toISOString(),finalElapsedMinutes:Math.floor(secs(k)/60)},...(state.completedKitchenTickets||[])]
    })
  }
  function bump(k,minutes){
    patch({kitchenTickets:state.kitchenTickets.map(x=>x.id===k.id?{...x,targetMinutes:Number(x.targetMinutes||10)+minutes}:x)})
  }

  return <Screen title="Kitchen Display">
    <div className="grid grid-cols-[1fr_320px] gap-5 p-5">
      <div>
        <div className="mb-4 flex items-center gap-3 rounded-3xl bg-white p-4 shadow">
          <img src={LOGO} className="h-14 w-14 rounded-2xl object-cover"/>
          <div>
            <b className="text-xl">Active Kitchen Orders</b>
            <div className="text-sm text-slate-500">Cards turn orange after target time and red after grace time.</div>
          </div>
          <select className="ml-auto rounded-xl border p-3" value={filter} onChange={e=>setFilter(e.target.value)}>
            <option>All</option><option>New</option><option>In Progress</option><option>Ready</option>
          </select>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {tickets.length===0&&<div className="col-span-3 rounded-3xl bg-white p-8 text-center text-slate-500 shadow">No active kitchen tickets.</div>}
          {tickets.map(k=><div key={k.id} className={`rounded-3xl border-2 p-4 shadow ${cls(k)}`}>
            <div className="flex justify-between">
              <b>#{k.id}</b>
              <span className="rounded-full bg-[#1b1512] px-3 py-1 text-xs font-bold text-white">{label(k)}</span>
            </div>
            <div className="my-3 rounded-2xl bg-white/70 p-3 text-center">
              <div className="text-xs text-slate-500">Elapsed</div>
              <div className="text-3xl font-black text-[#f4512c]">{fmt(k)}</div>
            </div>
            <div className="text-sm font-bold">{k.table} · {k.server}</div>
            <div className="mt-3 space-y-2">
              {k.items.map(i=><div key={i.lineId} className="rounded-xl bg-white/75 p-3">
                <b>{i.qty}x {i.name}</b>
                <div className="text-sm text-slate-500">{i.selectedModifier}</div>
              </div>)}
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <button onClick={()=>update(k,'In Progress')} className="rounded-xl bg-yellow-400 py-2 text-xs font-black">In Progress</button>
              <button onClick={()=>update(k,'Ready')} className="rounded-xl bg-green-600 py-2 text-xs font-black text-white">Ready</button>
              <button onClick={()=>complete(k)} className="rounded-xl bg-[#1b1512] py-2 text-xs font-black text-white">Completed</button>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button onClick={()=>bump(k,5)} className="rounded-xl border bg-white py-2 text-xs font-bold">+5 Min</button>
              <button onClick={()=>update(k,'New')} className="rounded-xl border bg-white py-2 text-xs font-bold">Reset Status</button>
            </div>
          </div>)}
        </div>
      </div>

      <aside className="rounded-3xl bg-white p-4 shadow">
        <div className="mb-3 flex items-center justify-between">
          <b className="text-xl">Completed Orders</b>
          <span className="rounded-full bg-orange-100 px-3 py-1 text-sm font-bold text-[#f4512c]">{(state.completedKitchenTickets||[]).length}</span>
        </div>
        <div className="max-h-[calc(100vh-230px)] overflow-auto">
          {(state.completedKitchenTickets||[]).length===0&&<div className="rounded-2xl bg-orange-50 p-5 text-center text-slate-500">No completed kitchen orders yet.</div>}
          {(state.completedKitchenTickets||[]).map(k=><div key={k.id} className="mb-3 rounded-2xl border p-3">
            <div className="flex justify-between"><b>#{k.id}</b><span>{k.finalElapsedMinutes||0} min</span></div>
            <div className="text-xs text-slate-500">{k.completedAt ? new Date(k.completedAt).toLocaleString() : ''}</div>
            <div className="mt-2 text-sm">{k.items?.map(i=>i.name).join(', ')}</div>
          </div>)}
        </div>
      </aside>
    </div>
  </Screen>
}

function Drawer({view,setView,close}){const nav=['Register','Orders','Kitchen','Inventory','Employees','Reports','Settings'];return <div onClick={close} className="fixed inset-0 z-[90] bg-black/40"><div onClick={e=>e.stopPropagation()} className="h-full w-80 bg-white p-5 shadow-2xl"><img src={LOGO} className="mb-5 h-32 w-full rounded-3xl object-cover"/>{nav.map(n=><button key={n} onClick={()=>{setView(n);close()}} className={`mb-2 block w-full rounded-2xl px-4 py-3 text-left font-bold ${view===n?'bg-[#f4512c] text-white':'hover:bg-orange-50'}`}>{n}</button>)}</div></div>}


function OrdersScreen({state,patch,setCart,setView}){
  function deleteOrder(id){patch({orders:state.orders.filter(o=>o.id!==id)})}
  function markOrder(id,status){patch({orders:state.orders.map(o=>o.id===id?{...o,status}:o)})}
  function refundPayment(p){
    patch({refunds:[{id:uid('REF'),paymentId:p.id,amount:p.total,createdAt:new Date().toISOString()},...(state.refunds||[])]})
  }

  return <Screen title="Orders & Tip Adjustments">
    <div className="grid grid-cols-2 gap-5 p-5">
      <Card title="Saved / Open Orders">
        {state.orders.length===0&&<div className="rounded-xl bg-orange-50 p-5 text-slate-500">No saved orders yet.</div>}
        {state.orders.map(o=>
          <div key={o.id} className="mb-3 rounded-2xl border bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div><b>{o.id}</b><div className="text-sm text-slate-500">{money(o.total)} · {o.status || 'Open'}</div></div>
              <select className="rounded-xl border p-2" value={o.status || 'Open'} onChange={e=>markOrder(o.id,e.target.value)}>
                <option>Open</option><option>Held</option><option>Paid</option><option>Void</option>
              </select>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button onClick={()=>{setCart(o.items);setView('Register')}} className="rounded-xl bg-[#f4512c] px-4 py-2 font-bold text-white">Load/Edit</button>
              <button onClick={()=>alert('Print order demo')} className="rounded-xl border px-4 py-2 font-bold">Print</button>
              <button onClick={()=>deleteOrder(o.id)} className="rounded-xl border px-4 py-2 font-bold text-red-600">Delete</button>
            </div>
          </div>
        )}
      </Card>

      <Card title="Paid Orders / Adjust Tips">
        {state.payments.length===0&&<div className="rounded-xl bg-orange-50 p-5 text-slate-500">No paid orders yet.</div>}
        {state.payments.map(p=><TipPaymentRow key={p.id} payment={p} state={state} patch={patch} refundPayment={refundPayment}/>)}
      </Card>

      <Card title="Refunds">
        {(state.refunds||[]).length===0&&<div className="rounded-xl bg-orange-50 p-5 text-slate-500">No refunds yet.</div>}
        {(state.refunds||[]).map(r=><div key={r.id} className="mb-2 rounded-xl border bg-red-50 p-3"><b>{r.id}</b><div>{money(r.amount)} · Payment {r.paymentId}</div></div>)}
      </Card>

      <Card title="Order Actions">
        <div className="grid grid-cols-2 gap-3">
          <button onClick={()=>setView('Register')} className="rounded-xl bg-[#f4512c] p-4 font-black text-white">New Order</button>
          <button onClick={()=>alert('Batch close demo')} className="rounded-xl border p-4 font-black">Batch Close</button>
          <button onClick={()=>alert('End of day report demo')} className="rounded-xl border p-4 font-black">End Day</button>
          <button onClick={()=>alert('Export orders demo')} className="rounded-xl border p-4 font-black">Export</button>
        </div>
      </Card>
    </div>
  </Screen>
}

function TipPaymentRow({payment,state,patch,refundPayment}){
  const [tip,setTip]=useState(payment.tip || 0)
  function saveTip(){
    patch({payments:state.payments.map(p=>p.id===payment.id?{...p,tip:Number(tip),total:Number(p.preTipTotal)+Number(tip),tipStatus:'Adjusted'}:p)})
  }
  return <div className="mb-3 rounded-2xl border bg-white p-4 shadow-sm">
    <div className="flex justify-between"><b>{payment.id}</b><span>{money(Number(payment.preTipTotal||0)+Number(payment.tip||0))}</span></div>
    <div className="text-sm text-slate-500">{payment.paymentMode} · {payment.tipStatus || 'Pending Tip'} · {new Date(payment.createdAt).toLocaleString()}</div>
    <div className="mt-3 grid grid-cols-[1fr_auto_auto_auto] gap-2">
      <input className="rounded-xl border p-2" type="number" step="0.01" value={tip} onChange={e=>setTip(e.target.value)} placeholder="Tip amount"/>
      <button onClick={saveTip} className="rounded-xl bg-[#f4512c] px-4 py-2 font-bold text-white">Adjust Tip</button>
      <button onClick={()=>alert('Receipt reprint demo')} className="rounded-xl border px-4 py-2 font-bold">Receipt</button>
      <button onClick={()=>refundPayment(payment)} className="rounded-xl border px-4 py-2 font-bold text-red-600">Refund</button>
    </div>
  </div>
}

function InventoryScreen({state,patch}){
  const blank={name:'',category:'Pizza',price:'',stock:'',cost:'',prepMinutes:10,image:'🍽️',modifiers:''}
  const [form,setForm]=useState(blank)
  const [editing,setEditing]=useState(null)

  function saveItem(e){
    e.preventDefault()
    if(!form.name)return
    const item={...form,id:editing || Date.now(),price:Number(form.price||0),stock:Number(form.stock||0),cost:Number(form.cost||0),prepMinutes:Number(form.prepMinutes||10)}
    if(editing) patch({menu:state.menu.map(i=>i.id===editing?item:i)})
    else patch({menu:[item,...state.menu],categories:[...new Set([...state.categories,item.category])]})
    setForm(blank);setEditing(null)
  }
  function editItem(item){setForm({...item});setEditing(item.id)}
  function deleteItem(id){patch({menu:state.menu.filter(i=>i.id!==id)})}

  return <Screen title="Inventory">
    <div className="grid grid-cols-[420px_1fr] gap-5 p-5">
      <Card title={editing?'Edit Menu Item':'Add Menu Item'}>
        <form onSubmit={saveItem} className="grid gap-3">
          <Input label="Item Name" value={form.name} onChange={v=>setForm({...form,name:v})}/>
          <Input label="Category" value={form.category} onChange={v=>setForm({...form,category:v})}/>
          <div className="grid grid-cols-3 gap-2">
            <Input label="Price" value={form.price} onChange={v=>setForm({...form,price:v})}/>
            <Input label="Stock" value={form.stock} onChange={v=>setForm({...form,stock:v})}/>
            <Input label="Cost" value={form.cost} onChange={v=>setForm({...form,cost:v})}/>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Input label="Prep Minutes" value={form.prepMinutes} onChange={v=>setForm({...form,prepMinutes:v})}/>
            <Input label="Icon / Emoji" value={form.image} onChange={v=>setForm({...form,image:v})}/>
          </div>
          <label className="block font-bold">Modifiers
            <textarea className="mt-1 h-24 w-full rounded-xl border p-3 font-normal" value={form.modifiers} onChange={e=>setForm({...form,modifiers:e.target.value})} placeholder="Comma separated: No Onion, Extra Cheese, Well Done"/>
          </label>
          <button className="rounded-xl bg-[#f4512c] py-3 font-bold text-white">{editing?'Save Changes':'Add Item'}</button>
          {editing&&<button type="button" onClick={()=>{setEditing(null);setForm(blank)}} className="rounded-xl border py-3 font-bold">Cancel Edit</button>}
        </form>
      </Card>

      <div className="grid grid-cols-3 gap-4">
        {state.menu.map(i=>
          <div key={i.id} className="rounded-2xl bg-white p-4 shadow">
            <div className="text-4xl">{i.image}</div>
            <b>{i.name}</b>
            <div>{money(i.price)} · {i.category}</div>
            <div className="text-sm">Stock {i.stock} · Prep {i.prepMinutes}m</div>
            <div className="mt-2 line-clamp-2 text-xs text-slate-500">{i.modifiers}</div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button onClick={()=>editItem(i)} className="rounded-xl border px-3 py-2 font-bold">Edit</button>
              <button onClick={()=>deleteItem(i.id)} className="rounded-xl border px-3 py-2 font-bold text-red-600">Delete</button>
            </div>
          </div>
        )}
      </div>
    </div>
  </Screen>
}


function EmployeesScreen({state,patch}){
  const blank = {
    name: '',
    pin: '',
    role: 'Server',
    hourlyRate: '',
    clockedIn: false,
    sales: 0,
    tips: 0
  }

  const [form,setForm] = useState(blank)
  const [editing,setEditing] = useState(null)

  function saveEmployee(e){
    e.preventDefault()

    if(!form.name.trim()){
      alert('Employee name is required')
      return
    }

    if(!form.pin.trim()){
      alert('Employee PIN is required')
      return
    }

    const employee = {
      ...form,
      id: editing || Date.now(),
      name: form.name.trim(),
      pin: form.pin.trim(),
      role: form.role || 'Server',
      hourlyRate: Number(form.hourlyRate || 0),
      clockedIn: Boolean(form.clockedIn),
      sales: Number(form.sales || 0),
      tips: Number(form.tips || 0)
    }

    if(editing){
      patch({
        employees: state.employees.map(emp => emp.id === editing ? employee : emp)
      })
    } else {
      patch({
        employees: [employee, ...state.employees]
      })
    }

    setForm(blank)
    setEditing(null)
  }

  function editEmployee(employee){
    setForm({
      name: employee.name || '',
      pin: employee.pin || '',
      role: employee.role || 'Server',
      hourlyRate: employee.hourlyRate || '',
      clockedIn: Boolean(employee.clockedIn),
      sales: employee.sales || 0,
      tips: employee.tips || 0
    })
    setEditing(employee.id)
  }

  function deleteEmployee(id){
    if(confirm('Delete this employee?')){
      patch({
        employees: state.employees.filter(emp => emp.id !== id)
      })
    }
  }

  function toggleClock(id){
    patch({
      employees: state.employees.map(emp =>
        emp.id === id ? { ...emp, clockedIn: !emp.clockedIn } : emp
      )
    })
  }

  return (
    <Screen title="Employees">
      <div className="grid grid-cols-[420px_1fr] gap-5 p-5">
        <Card title={editing ? 'Edit Employee' : 'Add Employee'}>
          <form onSubmit={saveEmployee} className="grid gap-3">
            <Input label="Employee Name" value={form.name} onChange={v=>setForm({...form,name:v})}/>
            <Input label="PIN" value={form.pin} onChange={v=>setForm({...form,pin:v})}/>

            <label className="block font-bold">
              Role
              <select
                className="mt-1 w-full rounded-xl border p-3 font-normal"
                value={form.role}
                onChange={e=>setForm({...form,role:e.target.value})}
              >
                <option>Server</option>
                <option>Manager</option>
                <option>Cashier</option>
                <option>Kitchen</option>
                <option>Bartender</option>
                <option>Admin</option>
              </select>
            </label>

            <Input label="Hourly Rate" value={form.hourlyRate} onChange={v=>setForm({...form,hourlyRate:v})}/>

            <label className="flex items-center gap-2 rounded-xl border p-3 font-bold">
              <input
                type="checkbox"
                checked={form.clockedIn}
                onChange={e=>setForm({...form,clockedIn:e.target.checked})}
                className="accent-[#f4512c]"
              />
              Clocked In
            </label>

            <button className="rounded-xl bg-[#f4512c] py-3 font-bold text-white">
              {editing ? 'Save Employee Changes' : 'Add Employee'}
            </button>

            {editing && (
              <button
                type="button"
                onClick={()=>{setEditing(null);setForm(blank)}}
                className="rounded-xl border py-3 font-bold"
              >
                Cancel Edit
              </button>
            )}
          </form>
        </Card>

        <div className="grid grid-cols-3 gap-4">
          {state.employees.length === 0 && (
            <div className="col-span-3 rounded-3xl bg-white p-8 text-center text-slate-500 shadow">
              No employees yet.
            </div>
          )}

          {state.employees.map(employee=>
            <div key={employee.id} className="rounded-3xl bg-white p-5 shadow">
              <div className="flex items-start justify-between">
                <div>
                  <b className="text-xl">{employee.name}</b>
                  <div className="text-sm text-slate-500">{employee.role}</div>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${employee.clockedIn ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                  {employee.clockedIn ? 'Clocked In' : 'Off'}
                </span>
              </div>

              <div className="mt-4 space-y-1 text-sm">
                <div className="flex justify-between"><span>PIN</span><b>{employee.pin}</b></div>
                <div className="flex justify-between"><span>Hourly</span><b>{money(employee.hourlyRate || 0)}</b></div>
                <div className="flex justify-between"><span>Sales</span><b>{money(employee.sales || 0)}</b></div>
                <div className="flex justify-between"><span>Tips</span><b>{money(employee.tips || 0)}</b></div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button onClick={()=>editEmployee(employee)} className="rounded-xl border px-3 py-2 font-bold">
                  Edit
                </button>
                <button onClick={()=>toggleClock(employee.id)} className="rounded-xl border px-3 py-2 font-bold">
                  {employee.clockedIn ? 'Clock Out' : 'Clock In'}
                </button>
                <button onClick={()=>deleteEmployee(employee.id)} className="col-span-2 rounded-xl border px-3 py-2 font-bold text-red-600">
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </Screen>
  )
}

function ReportsScreen({state,patch}){
  const defaults=state.reportSettings || {showSales:true,showOrders:true,showKitchen:true,showPayments:true}
  const [settings,setSettings]=useState(defaults)
  const sales=state.payments.reduce((s,p)=>s+p.total,0)
  function save(){patch({reportSettings:settings})}
  return <Screen title="Reports">
    <div className="grid grid-cols-[360px_1fr] gap-5 p-5">
      <Card title="Edit Report Dashboard">
        {Object.keys(settings).map(k=><label key={k} className="mb-3 block font-bold"><input className="mr-2 accent-[#f4512c]" type="checkbox" checked={settings[k]} onChange={e=>setSettings({...settings,[k]:e.target.checked})}/>{k.replace('show','Show ')}</label>)}
        <button onClick={save} className="rounded-xl bg-[#f4512c] px-5 py-3 font-bold text-white">Save Report Layout</button>
      </Card>
      <div className="grid grid-cols-4 gap-4">
        {settings.showSales&&<Stat label="Sales" value={money(sales)}/>}
        {settings.showOrders&&<Stat label="Orders" value={state.orders.length}/>}
        {settings.showKitchen&&<Stat label="Kitchen" value={state.kitchenTickets.length}/>}
        {settings.showPayments&&<Stat label="Payments" value={state.payments.length}/>}
      </div>
    </div>
  </Screen>
}

function SettingsScreen({state,patch}){
  const [s,setS]=useState(state.settings)
  const [cats,setCats]=useState(state.categories.join(', '))
  const [times,setTimes]=useState(state.menu.map(i=>({id:i.id,name:i.name,prepMinutes:i.prepMinutes})))

  function saveSettings(){
    patch({settings:s,categories:cats.split(',').map(x=>x.trim()).filter(Boolean)})
  }
  function saveKitchenTimes(){
    patch({menu:state.menu.map(i=>{const t=times.find(x=>x.id===i.id);return t?{...i,prepMinutes:Number(t.prepMinutes||10)}:i})})
  }

  return <Screen title="Settings">
    <div className="grid grid-cols-2 gap-5 p-5">
      <Card title="Edit POS Settings">
        <Input label="Restaurant Name" value={s.restaurantName || 'WOW Restaurant POS'} onChange={v=>setS({...s,restaurantName:v})}/>
        <Input label="Tax Rate" value={s.taxRate} onChange={v=>setS({...s,taxRate:v})}/>
        <Input label="Non-Cash Adjustment Rate" value={s.nonCashAdjustmentRate} onChange={v=>setS({...s,nonCashAdjustmentRate:v})}/>
        <Input label="Red Alert Grace Minutes" value={s.redAlertGraceMinutes} onChange={v=>setS({...s,redAlertGraceMinutes:v})}/>
        <label className="mt-3 block font-bold">Categories
          <textarea className="mt-1 h-24 w-full rounded-xl border p-3 font-normal" value={cats} onChange={e=>setCats(e.target.value)}/>
        </label>
        <button onClick={saveSettings} className="mt-4 rounded-xl bg-[#f4512c] px-5 py-3 font-bold text-white">Save POS Settings</button>
      </Card>
      <Card title="Edit Kitchen Time Settings">
        <div className="max-h-[520px] overflow-auto">
          {times.map(t=><div key={t.id} className="mb-2 grid grid-cols-[1fr_90px] items-center gap-2 rounded-xl border p-2"><span>{t.name}</span><input className="rounded border p-2 text-right" value={t.prepMinutes} onChange={e=>setTimes(times.map(x=>x.id===t.id?{...x,prepMinutes:e.target.value}:x))}/></div>)}
        </div>
        <button onClick={saveKitchenTimes} className="mt-4 rounded-xl bg-[#f4512c] px-5 py-3 font-bold text-white">Save Kitchen Times</button>
      </Card>
    </div>
  </Screen>
}

function ReceiptModal({payment,close,settings}){return <div className="fixed inset-0 z-[95] grid place-items-center bg-black/40"><div className="w-96 rounded-3xl bg-white p-6"><button onClick={close} className="float-right"><X/></button><img src={LOGO} className="mx-auto mb-4 h-24 w-24 rounded-3xl object-cover"/><h2 className="text-center text-xl font-black">{settings.restaurantName}</h2>{payment.items.map(i=><Line key={i.lineId} l={`${i.qty}x ${i.name}`} v={money(i.qty*i.price)}/>) }<hr className="my-3"/><Line l="Subtotal" v={money(payment.subtotal)}/>
<Line l="Tax" v={money(payment.tax)}/>
{payment.nonCashAdjustment > 0 && <Line l="Non-Cash Adj." v={money(payment.nonCashAdjustment)}/>}
<Line l="Cash Price" v={money(payment.cashTotal)} />
<Line l="Card/Non-Cash Price" v={money(payment.nonCashTotal)} />
<Line l={`Paid by ${payment.paymentMode}`} v={money(payment.preTipTotal)} bold orange/>
<div className="mt-3 rounded-xl bg-[#fff0e9] p-3 text-xs">Cash Discount Program: the cash price is available for cash payments. Non-cash payments include the disclosed non-cash adjustment where permitted.</div><div className="mt-5">Tip: __________________</div><div className="mt-4">Total: ________________</div><button onClick={()=>window.print()} className="mt-5 w-full rounded-xl bg-[#f4512c] py-3 font-bold text-white">Print</button></div></div>}
function Screen({title,children}){return <div className="h-[calc(100vh-80px)] overflow-auto bg-[#fff4ed]"><div className="p-5"><h1 className="text-3xl font-black">{title}</h1></div>{children}</div>}
function Card({title,children}){return <div className="rounded-3xl bg-white p-5 shadow"><h2 className="mb-4 text-xl font-black">{title}</h2>{children}</div>}
function Input({label,value,onChange}){return <label className="block font-bold">{label}<input className="mt-1 w-full rounded-xl border p-3 font-normal" value={value} onChange={e=>onChange(e.target.value)}/></label>}
function Line({l,v,bold,orange}){return <div className={`flex justify-between py-[1px] text-xs ${bold?'font-black':''} ${orange?'text-base text-[#f4512c]':''}`}><span>{l}</span><span>{v}</span></div>}
function Stat({label,value}){return <div className="rounded-3xl bg-white p-6 shadow"><div className="text-3xl font-black text-[#f4512c]">{value}</div><div>{label}</div></div>}
