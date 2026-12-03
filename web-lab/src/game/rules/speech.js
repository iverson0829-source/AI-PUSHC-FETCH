// 說話規則：客人離開時說哪一句話
// 對應規則書：「客人怎麼決定買不買」
// 驗收：npm run check 的「說話規則」

// 輸入：
//   customer  客人資料（客人包裡的一筆）
//   outcome   'bought' | 'hated_on_menu' | 'not_on_menu' | 'sold_out' | 'too_expensive'
// 回傳：要顯示在泡泡裡的那句話；不說話就回傳 null
export function pickLine(customer, outcome) {
  // 客人沒有台詞，就不說話
  if (!customer || !customer.lines) return null;

  // 依照客人離開的原因，拿對應的那一句
  const line = customer.lines[outcome];

  // 這種情況沒寫台詞，或只寫了空白，也不說話
  if (typeof line !== 'string' || line.trim() === '') return null;

  return line.trim();
}