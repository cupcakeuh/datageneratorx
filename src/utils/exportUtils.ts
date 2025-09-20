import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { Transaction } from '../types/transaction';

export function exportToCSV(data: Transaction[], filename: string = 'transactions'): void {
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => `"${row[header as keyof Transaction]}"`).join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToExcel(data: Transaction[], filename: string = 'transactions'): void {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Transactions');
  
  // Auto-size columns
  const cols = Object.keys(data[0]).map(key => {
    const maxLength = Math.max(
      key.length,
      ...data.map(row => String(row[key as keyof Transaction]).length)
    );
    return { width: Math.min(maxLength + 2, 30) };
  });
  worksheet['!cols'] = cols;
  
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

export function exportToPDF(data: Transaction[], filename: string = 'transactions'): void {
  const doc = new jsPDF('l', 'mm', 'a4'); // landscape orientation
  
  doc.setFontSize(16);
  doc.text('Bank Transaction Report', 14, 22);
  
  doc.setFontSize(10);
  doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 32);
  doc.text(`Total Records: ${data.length}`, 14, 38);
  
  const headers = [
    'Account ID', 'Tran ID', 'Date', 'Amount', 'Type', 'Sub Type',
    'Part Type', 'SRL', 'Particular', 'Code', 'Remarks', 'Ref Num', 'Time'
  ];
  
  const rows = data.map(transaction => [
    transaction.ACCOUNT_ID,
    transaction.TRAN_ID,
    transaction.TRAN_DATE,
    transaction.TRAN_AMT,
    transaction.TRAN_TYPE,
    transaction.TRAN_SUB_TYPE,
    transaction.PART_TRAN_TYPE,
    transaction.PART_TRAN_SRL_NUM.toString(),
    transaction.TRAN_PARTICULAR.length > 30 ? 
      transaction.TRAN_PARTICULAR.substring(0, 30) + '...' : 
      transaction.TRAN_PARTICULAR,
    transaction.TRAN_PARTICULAR_CODE,
    transaction.TRAN_RMKS,
    transaction.REF_NUM,
    transaction.RCRE_TIME
  ]);
  
  autoTable(doc, {
    head: [headers],
    body: rows,
    startY: 45,
    styles: {
      fontSize: 7,
      cellPadding: 2
    },
    headStyles: {
      fillColor: [41, 128, 185],
      textColor: 255,
      fontStyle: 'bold'
    },
    alternateRowStyles: {
      fillColor: [245, 245, 245]
    },
    columnStyles: {
      0: { cellWidth: 25 }, // Account ID
      1: { cellWidth: 20 }, // Tran ID
      2: { cellWidth: 18 }, // Date
      3: { cellWidth: 20 }, // Amount
      8: { cellWidth: 35 }, // Particular
      11: { cellWidth: 25 }, // Ref Num
      12: { cellWidth: 30 }  // Time
    }
  });
  
  doc.save(`${filename}.pdf`);
}