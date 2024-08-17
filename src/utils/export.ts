// Export utilities
export class ExportService {
  static exportToCSV(data: any[], filename: string) {
    if (data.length === 0) return;
    const headers = Object.keys(data[0]);
    const csv = [headers.join(','), ...data.map(row => headers.map(h => row[h]).join(','))].join('\n');
    this.download(csv, ${filename}.csv, 'text/csv');
  }

  static exportToJSON(data: any[], filename: string) {
    const json = JSON.stringify(data, null, 2);
    this.download(json, ${filename}.json, 'application/json');
  }

  private static download(content: string, filename: string, mimeType: string) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }
}