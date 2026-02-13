import html2canvas from 'html2canvas';
import ExcelJS from 'exceljs';
import { Task } from '../types';

export const exportAsImage = async (element: HTMLElement) => {
  if (!element) return;

  try {
    // Temporary scale up for retina quality
    const canvas = await html2canvas(element, {
      scale: 2,
      backgroundColor: null,
      useCORS: true,
      logging: false,
    });

    const link = document.createElement('a');
    link.download = `eisenhower-matrix-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (error) {
    console.error('Failed to export image:', error);
    alert('Failed to generate image. Please try again.');
  }
};

export const exportAsExcel = async (tasks: Task[]) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Eisenhower Matrix');

  worksheet.columns = [
    { width: 30 }, // Q1
    { width: 30 }, // Q2
    { width: 30 }, // Q3
    { width: 30 }, // Q4
  ];

  const headerRow = worksheet.addRow([
    'Urgent & Important (Q1)',
    'Important & Not Urgent (Q2)',
    'Not Urgent & Not Important (Q3)',
    'Urgent & Not Important (Q4)',
  ]);

  headerRow.font = { bold: true, size: 14 };
  headerRow.alignment = { vertical: 'middle', horizontal: 'center' };
  headerRow.height = 30;

  // Organize tasks
  const q1 = tasks.filter((t) => t.quadrant === 'q1');
  const q2 = tasks.filter((t) => t.quadrant === 'q2');
  const q3 = tasks.filter((t) => t.quadrant === 'q3');
  const q4 = tasks.filter((t) => t.quadrant === 'q4');

  const maxRows = Math.max(q1.length, q2.length, q3.length, q4.length);

  for (let i = 0; i < maxRows; i++) {
    const row = worksheet.addRow([
      q1[i]?.content || '',
      q2[i]?.content || '',
      q3[i]?.content || '',
      q4[i]?.content || '',
    ]);
    
    row.alignment = { vertical: 'top', horizontal: 'left', wrapText: true };
    row.height = 25;
  }

  // Meta info
  worksheet.addRow([]);
  const metaRow = worksheet.addRow([
    `Exported: ${new Date().toLocaleString()}`,
    `Total Tasks: ${tasks.length}`
  ]);
  metaRow.font = { size: 10, italic: true };

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });

  const link = document.createElement('a');
  link.download = `eisenhower-matrix-${Date.now()}.xlsx`;
  link.href = URL.createObjectURL(blob);
  link.click();
  URL.revokeObjectURL(link.href);
};