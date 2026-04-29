# Dorm Marketplace – Product Requirements

## 1) Scope Cut

### Payments
No payment gateway is included because Day 1 MVP only needs listing and claiming flow.

### Live Chat
Direct messaging is excluded because it increases product complexity unnecessarily.

### Delivery / Shipping
Delivery logistics are excluded because marketplace handoff is in person on campus.

---

## 2) MVP Features

1. Students can list used items.

2. Students can browse available listings.

3. Students can claim an item for in-person pickup.

---

## 3) Acceptance Criteria

### AC 1
Given an item is available  
When a buyer clicks Claim Item  
Then the item status becomes Claimed

### AC 2
Given an item is already claimed  
When another buyer attempts claim  
Then claim must fail

### AC 3
Given a buyer claims item but never picks it up  
When claim expiry timer completes  
Then item becomes available again