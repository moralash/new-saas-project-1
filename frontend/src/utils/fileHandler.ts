
import { Expense } from '../types';

// --- CSV PARSING ---

export const parseCSV = async (file: File): Promise<Partial<Expense>[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const text = event.target?.result as string;
      if (!text) return resolve([]);

      const lines = text.split('\n');
      const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
      
      const expenses: Partial<Expense>[] = [];

      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;
        
        // Handle quotes in CSV (basic handling)
        const matches = line.match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
        const values = matches ? matches.map(m => m.replace(/^"|"$/g, '').trim()) : line.split(',');

        if (values.length < 2) continue;

        const expense: any = {};
        
        // Map common CSV headers to Expense fields
        headers.forEach((header, index) => {
          const value = values[index];
          if (!value) return;

          if (header.includes('date')) expense.date = value;
          else if (header.includes('vendor') || header.includes('merchant') || header.includes('supplier')) expense.vendor = value;
          else if (header.includes('amount') || header.includes('total') || header.includes('price')) expense.amount = parseFloat(value.replace(/[^0-9.]/g, ''));
          else if (header.includes('category') || header.includes('type')) expense.category = value;
          else if (header.includes('desc') || header.includes('item')) expense.description = value;
          else if (header.includes('id') || header.includes('ref')) expense.invoiceNumber = value;
        });

        // Defaults if missing
        if (!expense.category) expense.category = 'General';
        if (!expense.description) expense.description = 'Imported from CSV';
        if (expense.amount && !isNaN(expense.amount)) {
            expenses.push(expense);
        }
      }
      resolve(expenses);
    };
    reader.onerror = (err) => reject(err);
    reader.readAsText(file);
  });
};

// --- EXPORT FUNCTIONS ---

const downloadFile = (content: string, filename: string, mimeType: string) => {
  const blob = new Blob([content], { type: mimeType });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.setAttribute('hidden', '');
  a.setAttribute('href', url);
  a.setAttribute('download', filename);
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};

export const exportToCSV = (data: any[], filename: string) => {
  if (data.length === 0) return;
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(fieldName => {
        const val = row[fieldName];
        return typeof val === 'string' && val.includes(',') ? `"${val}"` : val;
    }).join(','))
  ].join('\n');

  downloadFile(csvContent, `${filename}.csv`, 'text/csv');
};

export const exportToDocs = (data: any[], title: string) => {
  if (data.length === 0) return;
  
  // Dynamically get headers from the first object
  const headers = Object.keys(data[0]);

  let htmlContent = `
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; text-transform: uppercase; font-size: 12px; }
        td { font-size: 13px; }
        h1 { color: #333; }
        .date { color: #666; font-size: 12px; margin-bottom: 20px; }
      </style>
    </head>
    <body>
      <h1>${title}</h1>
      <p class="date">Generated on: ${new Date().toLocaleDateString()} at ${new Date().toLocaleTimeString()}</p>
      <table>
        <thead>
          <tr>
            ${headers.map(h => `<th>${h}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
          ${data.map(row => `
            <tr>
              ${headers.map(h => {
                let val = row[h];
                if (typeof val === 'object' && val !== null) val = JSON.stringify(val); // Simple handling for objects/arrays
                return `<td>${val !== undefined && val !== null ? val : '-'}</td>`;
              }).join('')}
            </tr>
          `).join('')}
        </tbody>
      </table>
    </body>
    </html>
  `;
  
  downloadFile(htmlContent, `${title}.doc`, 'application/msword');
};
