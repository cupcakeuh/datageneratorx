import { format, addDays, subDays } from 'date-fns';
import type { Transaction } from '../types/transaction';

const bankNames = [
  'KOTAK MAHINDRA BANK LIMITED',
  'HDFC BANK',
  'STATE BANK OF INDIA',
  'ICICI BANK',
  'AXIS BANK',
  'PUNJAB NATIONAL BANK',
  'CANARA BANK',
  'UNION BANK OF INDIA',
  'BANK OF BARODA',
  'INDIAN BANK'
];

const transactionDescriptions = [
  'KMB-KKBKTransfer',
  'RTGS',
  'NEFT',
  'IMPS',
  'UPI Transfer',
  'Cash Deposit',
  'Cheque Deposit',
  'Online Transfer'
];

const bankCodes = [
  'HDFC0000240',
  'HDFC0000001',
  'SBIN0000123',
  'ICIC0000456',
  'UTIB0000789',
  'PUNB0012345',
  'CNRB0006789',
  'UBIN0554321'
];

function generateRandomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateRandomAccountId(): string {
  return generateRandomNumber(1000000000, 9999999999).toString();
}

function generateRandomTransactionId(): string {
  const prefix = 'IN0';
  const number = generateRandomNumber(100000, 999999);
  return prefix + number;
}

function generateRandomAmount(): string {
  const amount = (Math.random() * 999999 + 1).toFixed(4);
  return amount;
}

function generateRandomDate(): string {
  const today = new Date();
  const randomDays = generateRandomNumber(-30, 30);
  const randomDate = randomDays >= 0 ? addDays(today, randomDays) : subDays(today, Math.abs(randomDays));
  return format(randomDate, 'M/d/yyyy');
}

function generateRandomRefNum(): string {
  const prefixes = ['1838RF', '1811IP', '1838II', '1838OI'];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const number = generateRandomNumber(5000000000, 5999999999);
  return prefix + number;
}

function generateRandomParticular(): string {
  const bankName = bankNames[Math.floor(Math.random() * bankNames.length)];
  const bankCode = bankCodes[Math.floor(Math.random() * bankCodes.length)];
  const description = transactionDescriptions[Math.floor(Math.random() * transactionDescriptions.length)];
  
  const formats = [
    `1-${bankName}`,
    `1-${bankName.split(' ')[0]} BANK ${bankCode}/2-${description}`,
    `1-${description}`,
    `1-${bankName.substring(0, 20)}-${description}`
  ];
  
  return formats[Math.floor(Math.random() * formats.length)];
}

function generateRandomDateTime(): string {
  const date = new Date();
  date.setDate(date.getDate() + generateRandomNumber(-30, 30));
  date.setHours(generateRandomNumber(8, 18));
  date.setMinutes(generateRandomNumber(0, 59));
  date.setSeconds(generateRandomNumber(0, 59));
  
  return format(date, 'yyyy-MM-dd HH:mm:ss.000');
}

export function generateTransactionData(count: number): Transaction[] {
  const transactions: Transaction[] = [];
  const accountIds = Array.from({ length: Math.min(count / 10, 50) }, () => generateRandomAccountId());
  
  for (let i = 0; i < count; i++) {
    const accountId = accountIds[Math.floor(Math.random() * accountIds.length)];
    const partTranType = Math.random() > 0.5 ? 'C' : 'D';
    
    transactions.push({
      ACCOUNT_ID: accountId,
      TRAN_ID: generateRandomTransactionId(),
      TRAN_DATE: generateRandomDate(),
      TRAN_AMT: generateRandomAmount(),
      TRAN_TYPE: 'T',
      TRAN_SUB_TYPE: 'CI',
      PART_TRAN_TYPE: partTranType,
      PART_TRAN_SRL_NUM: partTranType === 'C' ? 2 : 1,
      TRAN_PARTICULAR: generateRandomParticular(),
      TRAN_PARTICULAR_CODE: '',
      TRAN_RMKS: '',
      REF_NUM: generateRandomRefNum(),
      RCRE_TIME: generateRandomDateTime()
    });
  }
  
  return transactions;
}