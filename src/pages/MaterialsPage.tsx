import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Input } from '../components/Input';

interface ApplicationRecord {
  id: string;
  date: string;
  amount: number;
  purpose: string;
  status: 'approved' | 'pending' | 'rejected';
}

const applicationHistory: ApplicationRecord[] = [
  { id: '1', date: '2025-12-15', amount: 3000, purpose: 'PLA フィラメント購入', status: 'approved' },
  { id: '2', date: '2025-12-01', amount: 5000, purpose: 'アクリル板購入', status: 'approved' },
  { id: '3', date: '2026-01-05', amount: 2000, purpose: 'MDF板購入', status: 'pending' },
];

const TOTAL_BUDGET = 30000;
const CURRENT_BALANCE = 15000;

export function MaterialsPage() {
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const usagePercentage = ((TOTAL_BUDGET - CURRENT_BALANCE) / TOTAL_BUDGET) * 100;

  const getStatusLabel = (status: ApplicationRecord['status']) => {
    switch (status) {
      case 'approved':
        return '承認済み';
      case 'pending':
        return '申請中';
      case 'rejected':
        return '却下';
    }
  };

  const getStatusStyles = (status: ApplicationRecord['status']) => {
    switch (status) {
      case 'approved':
        return 'bg-[var(--color-success)]/20 text-[var(--color-success)]';
      case 'pending':
        return 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]';
      case 'rejected':
        return 'bg-[var(--color-error)]/20 text-[var(--color-error)]';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !purpose) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);

    // Reset form
    setAmount('');
    setPurpose('');
    alert('申請が送信されました');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ja-JP', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Layout showBackButton title="材料費利用申請">
      <div className="space-y-6">
        {/* Current Balance Section */}
        <Card>
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--color-text)]">
              現在の残高
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-[var(--color-primary)]">
                ¥{CURRENT_BALANCE.toLocaleString()}
              </span>
              <span className="text-sm text-[var(--color-text-secondary)]">
                / ¥{TOTAL_BUDGET.toLocaleString()}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="h-3 bg-[var(--color-surface-light)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-300"
                  style={{ width: `${usagePercentage}%` }}
                />
              </div>
              <div className="flex justify-between text-sm text-[var(--color-text-secondary)]">
                <span>使用済み: ¥{(TOTAL_BUDGET - CURRENT_BALANCE).toLocaleString()}</span>
                <span>{usagePercentage.toFixed(0)}% 使用</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Application Form Section */}
        <Card>
          <form onSubmit={handleSubmit} className="space-y-5">
            <h2 className="text-lg font-semibold text-[var(--color-text)]">
              新規申請
            </h2>

            <Input
              label="申請金額"
              type="number"
              placeholder="金額を入力"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min={1}
              max={CURRENT_BALANCE}
              required
              helpText={`最大 ¥${CURRENT_BALANCE.toLocaleString()} まで申請可能`}
            />

            <div className="space-y-1.5">
              <label
                htmlFor="purpose"
                className="block text-sm font-medium text-[var(--color-text)]"
              >
                利用目的
                <span className="text-[var(--color-error)] ml-0.5">*</span>
              </label>
              <textarea
                id="purpose"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder="利用目的を入力してください"
                required
                rows={3}
                className="
                  w-full px-4 py-2.5 text-base
                  border rounded-lg
                  bg-[var(--color-surface-light)]
                  text-[var(--color-text)]
                  transition-all duration-200
                  placeholder:text-[var(--color-text-muted)]
                  focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)]
                  border-[var(--color-border)]
                  resize-none
                "
              />
            </div>

            <Button
              type="submit"
              fullWidth
              loading={isSubmitting}
              disabled={!amount || !purpose}
            >
              申請する
            </Button>
          </form>
        </Card>

        {/* Application History Section */}
        <Card>
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-[var(--color-text)]">
              申請履歴
            </h2>

            {applicationHistory.length === 0 ? (
              <p className="text-[var(--color-text-secondary)] text-center py-4">
                申請履歴はありません
              </p>
            ) : (
              <div className="space-y-3">
                {applicationHistory.map((record) => (
                  <div
                    key={record.id}
                    className="p-4 bg-[var(--color-surface-light)] rounded-lg border border-[var(--color-border)]"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                      <div className="flex-1 min-w-0">
                        <p className="text-[var(--color-text)] font-medium truncate">
                          {record.purpose}
                        </p>
                        <p className="text-sm text-[var(--color-text-secondary)]">
                          {formatDate(record.date)}
                        </p>
                      </div>
                      <div className="flex items-center gap-3 sm:gap-4">
                        <span className="text-[var(--color-text)] font-semibold whitespace-nowrap">
                          ¥{record.amount.toLocaleString()}
                        </span>
                        <span
                          className={`px-2.5 py-1 text-xs font-medium rounded-full whitespace-nowrap ${getStatusStyles(record.status)}`}
                        >
                          {getStatusLabel(record.status)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>
    </Layout>
  );
}
