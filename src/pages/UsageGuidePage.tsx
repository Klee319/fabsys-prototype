import { useState } from 'react';
import { Layout } from '../components/Layout';
import { Card } from '../components/Card';

/**
 * タブの種類
 */
type TabType = 'rules' | 'manual' | 'beginner' | 'pricing';

interface TabConfig {
  key: TabType;
  label: string;
  icon: React.ReactNode;
}

/**
 * 利用ガイドページ (ログイン後のユーザー向け)
 * 利用ルール、機材マニュアル、初心者ガイド、料金体系を表示
 */
export function UsageGuidePage() {
  const [activeTab, setActiveTab] = useState<TabType>('rules');

  const tabs: TabConfig[] = [
    {
      key: 'rules',
      label: '利用ルール',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      key: 'manual',
      label: '機材マニュアル',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
    },
    {
      key: 'beginner',
      label: '初心者ガイド',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      key: 'pricing',
      label: '料金体系',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
  ];

  // 利用ルールのコンテンツ
  const renderRulesContent = () => (
    <div className="space-y-6">
      <Card padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4">基本ルール</h3>
        <ul className="space-y-3">
          {[
            '利用時間は予約した時間内に限ります。延長が必要な場合は事前に申請してください。',
            '機材の使用前には必ず点検を行い、異常があれば管理者に報告してください。',
            '使用後は機材の清掃と原状復帰を行ってください。',
            '飲食は指定エリアのみで行ってください。',
            '他の利用者の迷惑になる行為は禁止です。',
          ].map((rule, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-full flex items-center justify-center text-sm font-medium">
                {index + 1}
              </span>
              <span className="text-[var(--color-text-secondary)]">{rule}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4">安全に関するルール</h3>
        <ul className="space-y-3">
          {[
            '保護メガネ、手袋など必要な保護具を着用してください。',
            '機材使用中は離れないでください。',
            '緊急時は非常停止ボタンを押し、管理者に連絡してください。',
            '消火器・救急キットの位置を確認しておいてください。',
          ].map((rule, index) => (
            <li key={index} className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-[var(--color-error)]/10 text-[var(--color-error)] rounded-full flex items-center justify-center">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </span>
              <span className="text-[var(--color-text-secondary)]">{rule}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4">禁止事項</h3>
        <ul className="space-y-2 text-[var(--color-text-secondary)]">
          <li className="flex items-center gap-2">
            <span className="text-[var(--color-error)]">×</span>
            許可なく機材の設定を変更すること
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[var(--color-error)]">×</span>
            危険物の持ち込み
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[var(--color-error)]">×</span>
            商用目的での利用（許可がある場合を除く）
          </li>
          <li className="flex items-center gap-2">
            <span className="text-[var(--color-error)]">×</span>
            予約なしでの機材使用
          </li>
        </ul>
      </Card>
    </div>
  );

  // 機材マニュアルのコンテンツ
  const renderManualContent = () => (
    <div className="space-y-4">
      {[
        {
          name: '3Dプリンタ (Ultimaker S5)',
          category: '3Dプリンタ',
          description: '高精度なデュアルエクストルーダー搭載。PLA、ABS、TPUなど多様な素材に対応。',
          manual: [
            'フィラメントのセット方法',
            'Curaでのスライス設定',
            'プリント開始手順',
            'メンテナンス方法',
          ],
        },
        {
          name: 'レーザーカッター (trotec Speedy 360)',
          category: 'レーザー加工機',
          description: 'CO2レーザー搭載。アクリル、木材、布などの切断・彫刻が可能。',
          manual: [
            '素材のセット方法',
            'JobControlの使い方',
            '出力・速度の調整',
            '排気システムの確認',
          ],
        },
        {
          name: 'CNCフライス (Roland MDX-50)',
          category: 'CNC加工機',
          description: '小型精密切削機。樹脂、木材、アルミなどの加工に対応。',
          manual: [
            '素材の固定方法',
            'SRPPlayerでのツールパス作成',
            'エンドミルの選択',
            '加工開始手順',
          ],
        },
        {
          name: '刺繍ミシン (Brother PR1050X)',
          category: '繊維加工',
          description: '10針マルチニードル刺繍機。複雑なデザインの刺繍が可能。',
          manual: [
            '刺繍枠のセット',
            'PE-Designでのデータ作成',
            '糸の選択とセット',
            '刺繍開始手順',
          ],
        },
      ].map((equipment) => (
        <Card key={equipment.name} padding="lg" hoverable>
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-primary)]/10 to-[var(--color-accent)]/10 rounded-xl flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-[var(--color-text)]">{equipment.name}</h4>
                <span className="px-2 py-0.5 bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-xs rounded-full">
                  {equipment.category}
                </span>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] mb-3">{equipment.description}</p>
              <div className="flex flex-wrap gap-2">
                {equipment.manual.map((item) => (
                  <span key={item} className="px-3 py-1 bg-[var(--color-surface-light)] text-[var(--color-text-secondary)] text-xs rounded-lg border border-[var(--color-border)]">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Card>
      ))}

      <Card padding="md" className="bg-gradient-to-r from-[var(--color-primary)]/5 to-[var(--color-accent)]/5">
        <p className="text-sm text-[var(--color-text-secondary)] text-center">
          詳細なマニュアルはPDFで提供されています。必要な場合は管理者にお問い合わせください。
        </p>
      </Card>
    </div>
  );

  // 初心者ガイドのコンテンツ
  const renderBeginnerContent = () => (
    <div className="space-y-6">
      <Card padding="lg" className="bg-gradient-to-br from-[var(--color-primary)]/5 to-[var(--color-accent)]/5 border-[var(--color-primary)]/20">
        <div className="text-center">
          <h3 className="text-xl font-bold text-[var(--color-text)] mb-2">
            FabSpaceへようこそ!
          </h3>
          <p className="text-[var(--color-text-secondary)]">
            初めての方でも安心して利用できるよう、ステップバイステップでご案内します。
          </p>
        </div>
      </Card>

      <div className="space-y-4">
        {[
          {
            step: 1,
            title: '講習会に参加する',
            description: '初めて利用する機材は、必ず講習会を受講してください。講習会では基本操作と安全注意事項を学びます。',
            icon: '🎓',
          },
          {
            step: 2,
            title: '予約を取る',
            description: 'マイページから「利用予約」を選択し、使用したい機材と日時を予約します。',
            icon: '📅',
          },
          {
            step: 3,
            title: 'データを準備する',
            description: '使用する機材に合わせたデータを準備します。対応フォーマットは機材マニュアルを確認してください。',
            icon: '💾',
          },
          {
            step: 4,
            title: '当日: 受付を済ませる',
            description: '予約時間の5分前には到着し、受付で利用開始の手続きを行ってください。',
            icon: '✅',
          },
          {
            step: 5,
            title: '機材を使用する',
            description: '講習会で学んだ手順に従って機材を操作します。不明点があれば管理者に質問してください。',
            icon: '🔧',
          },
          {
            step: 6,
            title: '片付けと退出',
            description: '使用後は機材の清掃と原状復帰を行い、受付で利用終了の手続きを行ってください。',
            icon: '🧹',
          },
        ].map((item) => (
          <Card key={item.step} padding="md">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0">
                {item.step}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{item.icon}</span>
                  <h4 className="font-semibold text-[var(--color-text)]">{item.title}</h4>
                </div>
                <p className="text-sm text-[var(--color-text-secondary)]">{item.description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4">よくある質問</h3>
        <div className="space-y-4">
          {[
            { q: '予約のキャンセルはできますか？', a: '予約時間の24時間前まで無料でキャンセル可能です。それ以降はキャンセル料が発生する場合があります。' },
            { q: '材料は持ち込めますか？', a: 'はい、持ち込み可能です。ただし、使用前に管理者に確認してください。危険な素材は使用できません。' },
            { q: '作品の保管はできますか？', a: '一時的な保管スペースがありますが、長期保管はできません。当日中にお持ち帰りください。' },
          ].map((faq, index) => (
            <div key={index} className="border-b border-[var(--color-border)] pb-4 last:border-0 last:pb-0">
              <p className="font-medium text-[var(--color-text)] mb-1">Q. {faq.q}</p>
              <p className="text-sm text-[var(--color-text-secondary)]">A. {faq.a}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  // 料金体系のコンテンツ
  const renderPricingContent = () => (
    <div className="space-y-6">
      <Card padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4">基本料金</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="text-left py-3 px-4 font-medium text-[var(--color-text)]">利用タイプ</th>
                <th className="text-right py-3 px-4 font-medium text-[var(--color-text)]">料金（1時間あたり）</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-3 px-4 text-[var(--color-text-secondary)]">スペースのみ利用</td>
                <td className="py-3 px-4 text-right font-medium text-[var(--color-text)]">無料</td>
              </tr>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-3 px-4 text-[var(--color-text-secondary)]">3Dプリンタ</td>
                <td className="py-3 px-4 text-right font-medium text-[var(--color-text)]">300円</td>
              </tr>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-3 px-4 text-[var(--color-text-secondary)]">レーザーカッター</td>
                <td className="py-3 px-4 text-right font-medium text-[var(--color-text)]">500円</td>
              </tr>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-3 px-4 text-[var(--color-text-secondary)]">CNCフライス</td>
                <td className="py-3 px-4 text-right font-medium text-[var(--color-text)]">500円</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-[var(--color-text-secondary)]">刺繍ミシン</td>
                <td className="py-3 px-4 text-right font-medium text-[var(--color-text)]">200円</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4">材料費</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border)]">
                <th className="text-left py-3 px-4 font-medium text-[var(--color-text)]">材料</th>
                <th className="text-right py-3 px-4 font-medium text-[var(--color-text)]">料金</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-3 px-4 text-[var(--color-text-secondary)]">PLAフィラメント</td>
                <td className="py-3 px-4 text-right font-medium text-[var(--color-text)]">50円/10g</td>
              </tr>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-3 px-4 text-[var(--color-text-secondary)]">ABSフィラメント</td>
                <td className="py-3 px-4 text-right font-medium text-[var(--color-text)]">60円/10g</td>
              </tr>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-3 px-4 text-[var(--color-text-secondary)]">アクリル板 (A4)</td>
                <td className="py-3 px-4 text-right font-medium text-[var(--color-text)]">500円/枚</td>
              </tr>
              <tr className="border-b border-[var(--color-border)]">
                <td className="py-3 px-4 text-[var(--color-text-secondary)]">MDF板 (A4)</td>
                <td className="py-3 px-4 text-right font-medium text-[var(--color-text)]">200円/枚</td>
              </tr>
              <tr>
                <td className="py-3 px-4 text-[var(--color-text-secondary)]">刺繍糸</td>
                <td className="py-3 px-4 text-right font-medium text-[var(--color-text)]">100円/色</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[var(--color-text-secondary)] mt-4">
          ※ 材料は持ち込みも可能です。詳しくは管理者にお問い合わせください。
        </p>
      </Card>

      <Card padding="lg" className="bg-[var(--color-success)]/10 border-[var(--color-success)]/30">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[var(--color-success)]/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-[var(--color-success)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-[var(--color-success)] mb-1">学生特典</h4>
            <p className="text-sm text-[var(--color-text-secondary)]">
              本学の学生は、スペース利用が無料です。また、材料費は材料費利用申請を行うことで、一部助成を受けられる場合があります。
            </p>
          </div>
        </div>
      </Card>

      <Card padding="lg">
        <h3 className="text-lg font-semibold text-[var(--color-text)] mb-4">支払い方法</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { method: '現金', icon: '💴', available: true },
            { method: '学内ポイント', icon: '🎓', available: true },
            { method: 'クレジットカード', icon: '💳', available: false },
          ].map((payment) => (
            <div
              key={payment.method}
              className={`p-4 rounded-xl text-center border ${payment.available ? 'bg-[var(--color-surface-light)] border-[var(--color-border)]' : 'bg-[var(--color-surface-dark)] border-[var(--color-border)] opacity-50'}`}
            >
              <span className="text-2xl mb-2 block">{payment.icon}</span>
              <span className={`text-sm ${payment.available ? 'text-[var(--color-text)]' : 'text-[var(--color-text-secondary)]'}`}>
                {payment.method}
              </span>
              {!payment.available && (
                <span className="block text-xs text-[var(--color-text-secondary)] mt-1">準備中</span>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  // タブに応じたコンテンツをレンダリング
  const renderContent = () => {
    switch (activeTab) {
      case 'rules':
        return renderRulesContent();
      case 'manual':
        return renderManualContent();
      case 'beginner':
        return renderBeginnerContent();
      case 'pricing':
        return renderPricingContent();
      default:
        return null;
    }
  };

  return (
    <Layout showBackButton title="利用ガイド">
      <div className="space-y-6">
        {/* タブナビゲーション */}
        <div className="flex overflow-x-auto gap-2 pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all
                ${activeTab === tab.key
                  ? 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-accent)] text-white shadow-md'
                  : 'bg-[var(--color-card)] text-[var(--color-text-secondary)] hover:bg-[var(--color-card-hover)] border border-[var(--color-border)]'
                }
              `}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* コンテンツ */}
        {renderContent()}
      </div>
    </Layout>
  );
}
