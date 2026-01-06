import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: '予約をキャンセルしたい場合は？',
    answer:
      'マイページの予約一覧から該当する予約を選択し、「キャンセル」ボタンを押してください。予約開始時刻の24時間前まではペナルティなしでキャンセルできます。それ以降のキャンセルは、今後の予約に制限がかかる場合がありますのでご注意ください。',
  },
  {
    question: '機材が故障している場合は？',
    answer:
      '機材の故障を発見した場合は、すぐにスタッフにお知らせください。また、下記のお問い合わせフォームから「機材について」を選択してご連絡いただくことも可能です。故障の状況と機材名を詳しくお伝えください。',
  },
  {
    question: '講習を受けていない機材を使いたい場合は？',
    answer:
      '講習が必要な機材については、定期的に開催される講習会にご参加ください。講習会のスケジュールはホーム画面でご確認いただけます。講習完了後、該当機材の予約が可能になります。',
  },
];

type InquiryType = '予約について' | '機材について' | '講習会について' | 'その他';

const inquiryTypes: InquiryType[] = [
  '予約について',
  '機材について',
  '講習会について',
  'その他',
];

export function ContactPage() {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);
  const [selectedType, setSelectedType] = useState<InquiryType | ''>('');
  const [inquiryContent, setInquiryContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleFAQ = (index: number) => {
    setExpandedFAQ(expandedFAQ === index ? null : index);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType || !inquiryContent.trim()) {
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);

    // Reset form
    setSelectedType('');
    setInquiryContent('');
    alert('お問い合わせを送信しました。');
  };

  return (
    <Layout showBackButton title="お問い合わせ">
      <div className="space-y-6 sm:space-y-8">
        {/* FAQ Section */}
        <section>
          <h2 className="text-lg sm:text-xl font-semibold text-[var(--color-text)] mb-4">
            よくある質問
          </h2>
          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <Card key={index} padding="none" className="overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:bg-[var(--color-card-hover)] transition-colors"
                  aria-expanded={expandedFAQ === index}
                >
                  <span className="font-medium text-[var(--color-text)] pr-4">
                    {item.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-[var(--color-text-secondary)] flex-shrink-0 transition-transform duration-200 ${
                      expandedFAQ === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    expandedFAQ === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-[var(--color-text-secondary)] border-t border-[var(--color-border)]">
                    <p className="pt-4">{item.answer}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Contact Form Section */}
        <section>
          <h2 className="text-lg sm:text-xl font-semibold text-[var(--color-text)] mb-4">
            お問い合わせフォーム
          </h2>
          <Card>
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Inquiry Type Selection */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-[var(--color-text)]">
                  お問い合わせ種別
                  <span className="text-[var(--color-error)] ml-0.5">*</span>
                </label>
                <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
                  {inquiryTypes.map((type) => (
                    <label
                      key={type}
                      className={`
                        flex items-center justify-center px-3 py-2 sm:px-4 sm:py-2.5
                        border rounded-lg cursor-pointer
                        transition-all duration-200
                        text-sm sm:text-base
                        ${
                          selectedType === type
                            ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10 text-[var(--color-primary)]'
                            : 'border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]/50 hover:bg-[var(--color-surface-light)]'
                        }
                      `}
                    >
                      <input
                        type="radio"
                        name="inquiryType"
                        value={type}
                        checked={selectedType === type}
                        onChange={(e) =>
                          setSelectedType(e.target.value as InquiryType)
                        }
                        className="sr-only"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </div>

              {/* Inquiry Content Textarea */}
              <div className="space-y-1.5">
                <label
                  htmlFor="inquiryContent"
                  className="block text-sm font-medium text-[var(--color-text)]"
                >
                  お問い合わせ内容
                  <span className="text-[var(--color-error)] ml-0.5">*</span>
                </label>
                <textarea
                  id="inquiryContent"
                  name="inquiryContent"
                  value={inquiryContent}
                  onChange={(e) => setInquiryContent(e.target.value)}
                  placeholder="お問い合わせ内容を入力してください"
                  rows={5}
                  required
                  className="
                    w-full px-4 py-2.5 text-base
                    border rounded-lg
                    bg-[var(--color-surface-light)]
                    text-[var(--color-text)]
                    transition-all duration-200
                    placeholder:text-[var(--color-text-muted)]
                    focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)]
                    border-[var(--color-border)]
                    resize-vertical
                  "
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                fullWidth
                loading={isSubmitting}
                disabled={!selectedType || !inquiryContent.trim()}
              >
                送信する
              </Button>
            </form>
          </Card>
        </section>

        {/* Contact Info Section */}
        <section>
          <h2 className="text-lg sm:text-xl font-semibold text-[var(--color-text)] mb-4">
            連絡先
          </h2>
          <Card>
            <div className="space-y-4">
              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-[var(--color-primary)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Email
                  </p>
                  <a
                    href="mailto:fabspace@example.ac.jp"
                    className="text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    fabspace@example.ac.jp
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-[var(--color-primary)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Phone
                  </p>
                  <a
                    href="tel:03-1234-5678"
                    className="text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
                  >
                    03-1234-5678
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-[var(--color-primary)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Location
                  </p>
                  <p className="text-[var(--color-text)]">〇〇棟 3階</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-primary)]/10 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-[var(--color-primary)]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Hours
                  </p>
                  <p className="text-[var(--color-text)]">平日 9:00-21:00</p>
                </div>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </Layout>
  );
}
