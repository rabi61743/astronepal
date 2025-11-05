import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Download, FileText, Image as ImageIcon, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Alert, AlertDescription } from './ui/alert';

interface ExportDataProps {
  userId?: string;
}

export default function ExportData({ userId }: ExportDataProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const exportBirthChartAsPDF = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const chartElement = document.querySelector('[data-birth-chart]') as HTMLElement;
      
      if (!chartElement) {
        setError('Birth chart not found. Please navigate to the birth chart page first.');
        setLoading(false);
        return;
      }

      const canvas = await html2canvas(chartElement, {
        scale: 2,
        backgroundColor: '#ffffff',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
      pdf.save('birth-chart.pdf');

      setSuccess('Birth chart exported successfully!');
    } catch (err) {
      setError('Failed to export birth chart. Please try again.');
      console.error(err);
    }

    setLoading(false);
  };

  const exportBirthChartAsImage = async () => {
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const chartElement = document.querySelector('[data-birth-chart]') as HTMLElement;
      
      if (!chartElement) {
        setError('Birth chart not found. Please navigate to the birth chart page first.');
        setLoading(false);
        return;
      }

      const canvas = await html2canvas(chartElement, {
        scale: 2,
        backgroundColor: '#ffffff',
      });

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'birth-chart.png';
          link.click();
          URL.revokeObjectURL(url);
          setSuccess('Birth chart image downloaded!');
        }
      });
    } catch (err) {
      setError('Failed to export birth chart. Please try again.');
      console.error(err);
    }

    setLoading(false);
  };

  const exportHoroscopeData = async () => {
    if (!userId) {
      setError('Please log in to export your horoscope data.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const { data: horoscopes, error: fetchError } = await supabase
        .from('horoscopes')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (userError) throw userError;

      const exportData = {
        user: userData,
        horoscopes: horoscopes || [],
        exportedAt: new Date().toISOString(),
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: 'application/json',
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `horoscope-data-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);

      setSuccess('Horoscope data exported successfully!');
    } catch (err) {
      setError('Failed to export horoscope data. Please try again.');
      console.error(err);
    }

    setLoading(false);
  };

  const exportChatHistory = async () => {
    if (!userId) {
      setError('Please log in to export your chat history.');
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const { data: messages, error: fetchError } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: true });

      if (fetchError) throw fetchError;

      const exportData = {
        messages: messages || [],
        exportedAt: new Date().toISOString(),
      };

      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: 'application/json',
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `chat-history-${new Date().toISOString().split('T')[0]}.json`;
      link.click();
      URL.revokeObjectURL(url);

      setSuccess('Chat history exported successfully!');
    } catch (err) {
      setError('Failed to export chat history. Please try again.');
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto space-y-6 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Download className="h-6 w-6" />
              Export Your Data
            </CardTitle>
            <CardDescription>
              Download your astrology data, birth charts, and chat history
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {success && (
              <Alert>
                <AlertDescription>{success}</AlertDescription>
              </Alert>
            )}

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Birth Chart PDF
                  </CardTitle>
                  <CardDescription>Export your birth chart as a PDF document</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={exportBirthChartAsPDF}
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Exporting...
                      </>
                    ) : (
                      <>
                        <Download className="mr-2 h-4 w-4" />
                        Export as PDF
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ImageIcon className="h-5 w-5" />
                    Birth Chart Image
                  </CardTitle>
                  <CardDescription>Download your birth chart as a PNG image</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={exportBirthChartAsImage}
                    disabled={loading}
                    variant="outline"
                    className="w-full"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Exporting...
                      </>
                    ) : (
                      <>
                        <Download className="mr-2 h-4 w-4" />
                        Export as Image
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Horoscope Data
                  </CardTitle>
                  <CardDescription>Export all your horoscope readings as JSON</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={exportHoroscopeData}
                    disabled={loading || !userId}
                    variant="outline"
                    className="w-full"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Exporting...
                      </>
                    ) : (
                      <>
                        <Download className="mr-2 h-4 w-4" />
                        Export Horoscopes
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Chat History
                  </CardTitle>
                  <CardDescription>Download your AI chat conversations</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={exportChatHistory}
                    disabled={loading || !userId}
                    variant="outline"
                    className="w-full"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Exporting...
                      </>
                    ) : (
                      <>
                        <Download className="mr-2 h-4 w-4" />
                        Export Chat
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Alert>
              <AlertDescription>
                <strong>Note:</strong> To export your birth chart, please navigate to the Birth Chart
                page first. All other exports can be done from this page.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
