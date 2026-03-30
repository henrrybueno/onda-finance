import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TransferForm } from './TransferForm';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { useBalanceStore } from '@/store/balanceStore';
import { mockApi } from '@/mocks/data';

// Mock dependências
vi.mock('@/store/balanceStore', () => ({
  useBalanceStore: vi.fn(),
}));
vi.mock('@/hooks/use-toast', () => ({
  useToast: () => ({ toast: vi.fn() }),
}));
vi.mock('@/mocks/data', () => ({
  mockApi: {
    addTransaction: vi.fn(),
  },
}));

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: false } },
});

const renderWithProviders = (component: React.ReactNode) => {
  return render(
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>{component}</BrowserRouter>
    </QueryClientProvider>
  );
};

describe('TransferForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Default mock implementation
    (useBalanceStore as any).mockImplementation((selector: any) => {
      const state = { balance: 1000, deductBalance: vi.fn() };
      return selector(state);
    });
  });

  it('Renderiza o formulário corretamente', () => {
    renderWithProviders(<TransferForm />);
    expect(screen.getByLabelText(/Nome do Destinatário/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Chave PIX ou Conta/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Valor/i)).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Confirmar Transferência/i })
    ).toBeInTheDocument();
  });

  it('Exibe erros de validação ao submeter vazio', async () => {
    renderWithProviders(<TransferForm />);
    const submitButton = screen.getByRole('button', {
      name: /Confirmar Transferência/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText('Nome deve ter no mínimo 3 caracteres.')
      ).toBeInTheDocument();
      expect(
        screen.getByText('A chave PIX ou conta é obrigatória.')
      ).toBeInTheDocument();
      expect(screen.getByText('O valor mínimo é R$ 1,00.')).toBeInTheDocument();
    });
  });

  it('Exibe erro de saldo insuficiente', async () => {
    renderWithProviders(<TransferForm />);
    fireEvent.change(screen.getByLabelText(/Nome do Destinatário/i), {
      target: { value: 'João Silva' },
    });
    fireEvent.change(screen.getByLabelText(/Chave PIX ou Conta/i), {
      target: { value: 'joao@email.com' },
    });
    fireEvent.change(screen.getByLabelText(/Valor/i), {
      target: { value: '2000' }, // Balance is strictly 1000
    });

    const submitButton = screen.getByRole('button', {
      name: /Confirmar Transferência/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Saldo insuficiente.')).toBeInTheDocument();
    });
  });

  it('Submete com sucesso quando dados são válidos', async () => {
    (mockApi.addTransaction as any).mockResolvedValueOnce({ id: '1' });
    renderWithProviders(<TransferForm />);

    fireEvent.change(screen.getByLabelText(/Nome do Destinatário/i), {
      target: { value: 'Maria Oliveira' },
    });
    fireEvent.change(screen.getByLabelText(/Chave PIX ou Conta/i), {
      target: { value: 'maria@email.com' },
    });
    fireEvent.change(screen.getByLabelText(/Valor/i), {
      target: { value: '500' },
    });

    const submitButton = screen.getByRole('button', {
      name: /Confirmar Transferência/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockApi.addTransaction).toHaveBeenCalledWith({
        type: 'pix',
        amount: -500,
        description: 'Para: Maria Oliveira',
      });
    });
  });

  it('Desabilita o botão durante o loading', async () => {
    // Make it pending slightly
    (mockApi.addTransaction as any).mockImplementationOnce(
      () => new Promise((resolve) => setTimeout(resolve, 100))
    );
    renderWithProviders(<TransferForm />);

    fireEvent.change(screen.getByLabelText(/Nome do Destinatário/i), {
      target: { value: 'Maria Oliveira' },
    });
    fireEvent.change(screen.getByLabelText(/Chave PIX ou Conta/i), {
      target: { value: 'maria@email.com' },
    });
    fireEvent.change(screen.getByLabelText(/Valor/i), {
      target: { value: '500' },
    });

    const submitButton = screen.getByRole('button', {
      name: /Confirmar Transferência/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(submitButton).toBeDisabled();
      expect(submitButton).toHaveTextContent('Processando...');
    });
  });
});
