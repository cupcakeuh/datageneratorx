import React, { useState } from 'react';
import { useEffect } from 'react';
import { Download, FileSpreadsheet, FileText, Database, RefreshCw } from 'lucide-react';
import { generateTransactionData } from '../utils/dataGenerator';
import { exportToCSV, exportToExcel, exportToPDF } from '../utils/exportUtils';
import type { Transaction } from '../types/transaction';

export default function TransactionGenerator() {
  const [recordCount, setRecordCount] = useState<number>(500);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<string>('');

  // Electron menu integration
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).electronAPI) {
      const electronAPI = (window as any).electronAPI;
      
      electronAPI.onGenerateData(() => {
        handleGenerate();
      });
      
      electronAPI.onExportCSV(() => {
        if (transactions.length > 0) handleExport('csv');
      });
      
      electronAPI.onExportExcel(() => {
        if (transactions.length > 0) handleExport('excel');
      });
      
      electronAPI.onExportPDF(() => {
        if (transactions.length > 0) handleExport('pdf');
      });
      
      return () => {
        electronAPI.removeAllListeners('generate-data');
        electronAPI.removeAllListeners('export-csv');
        electronAPI.removeAllListeners('export-excel');
        electronAPI.removeAllListeners('export-pdf');
      };
    }
  }, [transactions]);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Add a small delay to show loading state
    setTimeout(() => {
      const data = generateTransactionData(recordCount);
      setTransactions(data);
      setIsGenerating(false);
    }, 500);
  };

  const handleExport = async (format: 'csv' | 'excel' | 'pdf') => {
    if (transactions.length === 0) return;
    
    setIsExporting(format);
    const filename = `bank_transactions_${new Date().toISOString().split('T')[0]}`;
    
    setTimeout(() => {
      switch (format) {
        case 'csv':
          exportToCSV(transactions, filename);
          break;
        case 'excel':
          exportToExcel(transactions, filename);
          break;
        case 'pdf':
          exportToPDF(transactions, filename);
          break;
      }
      setIsExporting('');
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Bank Transaction Data Generator
          </h1>
          <p className="text-lg text-gray-600">
            Generate realistic bank transaction data for testing and development
          </p>
        </div>

        {/* Control Panel */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Number of Records
              </label>
              <div className="space-y-2">
                <input
                  type="range"
                  min="200"
                  max="2000"
                  step="50"
                  value={recordCount}
                  onChange={(e) => setRecordCount(Number(e.target.value))}
                  className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-sm text-gray-500">
                  <span>200</span>
                  <span className="font-semibold text-blue-600">{recordCount}</span>
                  <span>2000</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Database className="w-5 h-5" />
                  Generate Data
                </>
              )}
            </button>
          </div>
        </div>

        {/* Export Panel */}
        {transactions.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Export Generated Data ({transactions.length} records)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => handleExport('csv')}
                disabled={isExporting !== ''}
                className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isExporting === 'csv' ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <FileText className="w-5 h-5" />
                    Export CSV
                  </>
                )}
              </button>

              <button
                onClick={() => handleExport('excel')}
                disabled={isExporting !== ''}
                className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isExporting === 'excel' ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <FileSpreadsheet className="w-5 h-5" />
                    Export Excel
                  </>
                )}
              </button>

              <button
                onClick={() => handleExport('pdf')}
                disabled={isExporting !== ''}
                className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isExporting === 'pdf' ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    Export PDF
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Data Preview */}
        {transactions.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Data Preview (First 10 Records)
            </h2>
            <div className="overflow-x-auto">
              <table className="min-w-full table-auto text-sm">
                <thead className="bg-blue-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Account ID</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Tran ID</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Date</th>
                    <th className="px-4 py-3 text-right font-semibold text-gray-700">Amount</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Type</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Particular</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Ref Num</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.slice(0, 10).map((transaction, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                      <td className="px-4 py-3 font-mono text-sm">{transaction.ACCOUNT_ID}</td>
                      <td className="px-4 py-3 font-mono text-sm">{transaction.TRAN_ID}</td>
                      <td className="px-4 py-3">{transaction.TRAN_DATE}</td>
                      <td className="px-4 py-3 text-right font-mono">
                        <span className={transaction.PART_TRAN_TYPE === 'C' ? 'text-green-600' : 'text-red-600'}>
                          {transaction.PART_TRAN_TYPE === 'C' ? '+' : '-'}{transaction.TRAN_AMT}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          transaction.PART_TRAN_TYPE === 'C' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {transaction.PART_TRAN_TYPE === 'C' ? 'Credit' : 'Debit'}
                        </span>
                      </td>
                      <td className="px-4 py-3 max-w-xs truncate" title={transaction.TRAN_PARTICULAR}>
                        {transaction.TRAN_PARTICULAR}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs">{transaction.REF_NUM}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {transactions.length > 10 && (
              <p className="text-center text-gray-500 mt-4">
                ... and {transactions.length - 10} more records
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}