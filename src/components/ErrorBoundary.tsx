import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  isPermissionError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, isPermissionError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const msg = error?.message ?? '';
    const isPermissionError =
      msg.includes('permission-denied') ||
      msg.includes('Missing or insufficient permissions') ||
      msg.includes('operationType');
    return { hasError: true, isPermissionError };
  }

  componentDidCatch(error: Error): void {
    console.error('KodAtölyesi beklenmeyen hata:', error);
  }

  handleReload = (): void => {
    this.setState({ hasError: false, isPermissionError: false });
    window.location.reload();
  };

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF7F9] text-[#1F1622] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-white border border-[#E6D7E1] p-7 space-y-4 text-center shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#FDF2F8] border border-[#FBCFE8] text-[#9D174D] flex items-center justify-center mx-auto">
              <AlertTriangle className="w-5 h-5" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-semibold text-[#1F1622]">
              {this.state.isPermissionError
                ? 'Bulut erişiminde bir sorun oluştu'
                : 'Beklenmeyen bir durum oluştu'}
            </h1>
            <p className="text-sm text-[#5A4B5E] leading-relaxed">
              {this.state.isPermissionError
                ? 'Oturumun doğrulanırken veya veritabanı kaydı yapılırken yetki hatası alındı. Sayfayı yenileyip yeniden oturum açabilirsin.'
                : 'Çalışma alanın yüklenirken beklenmeyen bir hata meydana geldi. Yerel notların güvende; sayfayı yenileyerek devam edebilirsin.'}
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#9D174D] text-white text-sm font-medium hover:bg-[#831843] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Sayfayı Yenile</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
