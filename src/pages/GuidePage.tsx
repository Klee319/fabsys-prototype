import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useApp } from '../context/AppContext';

/**
 * ファブスペース講習会案内・利用規約ページ (S-02)
 *
 * 機能:
 * - ファブスペースの施設案内情報を表示
 * - 利用規約をスクロール可能なエリアに表示
 * - 利用規約への同意チェックボックス
 * - 同意後に登録ページへ進むボタンを有効化
 */
export function GuidePage() {
  const navigate = useNavigate();
  const { dispatch } = useApp();
  const [isAgreed, setIsAgreed] = useState(false);

  /**
   * チェックボックスの状態変更ハンドラ
   * グローバルステートとローカルステートの両方を更新
   */
  const handleAgreementChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const checked = event.target.checked;
    setIsAgreed(checked);
    dispatch({ type: 'SET_TERMS_AGREED', payload: checked });
  };

  /**
   * 「次へ進む」ボタンクリックハンドラ
   * 利用規約に同意済みの場合のみ登録ページへ遷移
   */
  const handleProceed = () => {
    if (isAgreed) {
      navigate('/register');
    }
  };

  return (
    <Layout title="講習会案内・利用規約" showBackButton={true}>
      <div className="space-y-6">
        {/* 施設案内セクション */}
        <Card padding="lg">
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-4">
            FabSpace 施設案内
          </h2>

          <div className="space-y-4 text-sm text-[var(--color-text-secondary)]">
            {/* 利用時間 */}
            <div>
              <h3 className="font-medium text-[var(--color-text)] mb-2">
                利用可能時間
              </h3>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>平日: 9:00 - 21:00</li>
                <li>土曜日: 10:00 - 18:00</li>
                <li>日曜日・祝日: 休館</li>
              </ul>
            </div>

            {/* 利用可能機材 */}
            <div>
              <h3 className="font-medium text-[var(--color-text)] mb-2">
                利用可能機材
              </h3>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>3Dプリンター (FDM/光造形)</li>
                <li>レーザーカッター</li>
                <li>CNCルーター</li>
                <li>電子工作ステーション</li>
                <li>木工・金属加工工具</li>
                <li>ミシン・刺繍機</li>
              </ul>
            </div>

            {/* 安全講習について */}
            <div>
              <h3 className="font-medium text-[var(--color-text)] mb-2">
                安全講習について
              </h3>
              <p className="leading-relaxed">
                FabSpaceをご利用いただくには、初回利用時に安全講習の受講が必須となります。
                講習では各機材の基本的な操作方法、安全上の注意事項、緊急時の対応について説明いたします。
                講習は約60分程度で、受講後に利用者カードを発行いたします。
              </p>
            </div>
          </div>
        </Card>

        {/* 利用規約セクション */}
        <Card padding="lg">
          <h2 className="text-lg font-semibold text-[var(--color-text)] mb-4">
            利用規約
          </h2>

          {/* スクロール可能な利用規約表示エリア */}
          <div
            className="h-64 overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50 text-sm text-[var(--color-text-secondary)] leading-relaxed"
            role="region"
            aria-label="利用規約本文"
          >
            <TermsOfUseContent />
          </div>
        </Card>

        {/* 同意チェックボックスと次へ進むボタン */}
        <Card padding="lg">
          <div className="space-y-4">
            {/* チェックボックス */}
            <label className="flex items-start gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={isAgreed}
                onChange={handleAgreementChange}
                className="mt-0.5 w-5 h-5 rounded border-gray-300 text-[var(--color-primary)] focus:ring-[var(--color-primary)] focus:ring-2 cursor-pointer"
                aria-describedby="terms-agreement-description"
              />
              <span
                id="terms-agreement-description"
                className="text-sm text-[var(--color-text)] group-hover:text-[var(--color-primary)] transition-colors"
              >
                上記の利用規約を確認し、内容に同意します
              </span>
            </label>

            {/* 次へ進むボタン */}
            <Button
              onClick={handleProceed}
              disabled={!isAgreed}
              fullWidth
              size="lg"
              aria-disabled={!isAgreed}
            >
              次へ進む
            </Button>

            {/* 戻るリンク */}
            <div className="text-center">
              <Link
                to="/"
                className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] transition-colors underline"
              >
                ログインページへ戻る
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
}

/**
 * 利用規約の本文コンポーネント
 * 規約内容を構造化して表示
 */
function TermsOfUseContent() {
  return (
    <div className="space-y-4">
      <section>
        <h3 className="font-medium text-[var(--color-text)] mb-2">
          第1条（目的）
        </h3>
        <p>
          本規約は、FabSpace（以下「本施設」といいます）の利用に関する基本的な事項を定め、
          利用者が安全かつ円滑に本施設を利用できるようにすることを目的とします。
          本施設は、ものづくりを通じた学習・研究・創造活動を支援することを使命としています。
        </p>
      </section>

      <section>
        <h3 className="font-medium text-[var(--color-text)] mb-2">
          第2条（利用資格）
        </h3>
        <p>
          本施設を利用できる者は、以下のいずれかに該当する者とします。
        </p>
        <ul className="list-decimal list-inside mt-2 space-y-1 ml-2">
          <li>本学の学生（学部生、大学院生、研究生を含む）</li>
          <li>本学の教職員</li>
          <li>その他、施設管理者が特に認めた者</li>
        </ul>
      </section>

      <section>
        <h3 className="font-medium text-[var(--color-text)] mb-2">
          第3条（利用手続き）
        </h3>
        <p>
          本施設を利用しようとする者は、事前に安全講習を受講し、
          利用者登録を完了する必要があります。利用者登録は本システムを通じて行うものとし、
          登録時には正確な情報を提供していただく必要があります。
          虚偽の情報を登録した場合、利用資格を取り消すことがあります。
        </p>
      </section>

      <section>
        <h3 className="font-medium text-[var(--color-text)] mb-2">
          第4条（利用時間）
        </h3>
        <p>
          本施設の利用時間は、原則として平日9:00から21:00まで、
          土曜日は10:00から18:00までとします。
          日曜日および祝日は休館日とします。
          ただし、大学の行事等により臨時休館する場合があります。
          臨時休館については、事前に本システムおよび施設内掲示にてお知らせいたします。
        </p>
      </section>

      <section>
        <h3 className="font-medium text-[var(--color-text)] mb-2">
          第5条（予約）
        </h3>
        <p>
          機材の利用にあたっては、本システムを通じて事前予約を行う必要があります。
          予約は利用日の14日前から受け付けます。
          予約のキャンセルは、利用日の前日17:00までに行ってください。
          無断キャンセルが3回に達した場合、一定期間の利用制限を行うことがあります。
        </p>
      </section>

      <section>
        <h3 className="font-medium text-[var(--color-text)] mb-2">
          第6条（安全管理）
        </h3>
        <p>
          利用者は、機材の操作にあたり、安全講習で学んだ内容を遵守し、
          適切な保護具を着用してください。
          機材の故障や異常を発見した場合は、直ちにスタッフに報告してください。
          安全上問題のある行為が認められた場合、即座に利用を中止していただくことがあります。
        </p>
      </section>

      <section>
        <h3 className="font-medium text-[var(--color-text)] mb-2">
          第7条（禁止事項）
        </h3>
        <p>本施設において、以下の行為を禁止します。</p>
        <ul className="list-decimal list-inside mt-2 space-y-1 ml-2">
          <li>許可なく機材を操作すること</li>
          <li>機材を損傷させる行為</li>
          <li>危険物の持ち込み</li>
          <li>飲食（指定エリアを除く）</li>
          <li>他の利用者の迷惑となる行為</li>
          <li>営利目的での利用（許可を得た場合を除く）</li>
          <li>法令に違反する製作物の作成</li>
        </ul>
      </section>

      <section>
        <h3 className="font-medium text-[var(--color-text)] mb-2">
          第8条（損害賠償）
        </h3>
        <p>
          利用者が故意または過失により本施設の機材等を損傷した場合、
          その修理または交換に要する費用を請求することがあります。
          また、利用者自身の怪我については、重大な過失が施設側にある場合を除き、
          自己責任とします。
        </p>
      </section>

      <section>
        <h3 className="font-medium text-[var(--color-text)] mb-2">
          第9条（個人情報の取り扱い）
        </h3>
        <p>
          利用者登録において収集した個人情報は、本施設の運営管理のためにのみ使用し、
          第三者への提供は行いません。
          ただし、法令に基づく開示請求があった場合はこの限りではありません。
          詳細は本学のプライバシーポリシーをご確認ください。
        </p>
      </section>

      <section>
        <h3 className="font-medium text-[var(--color-text)] mb-2">
          第10条（規約の変更）
        </h3>
        <p>
          本規約は、必要に応じて変更することがあります。
          変更後の規約は、本システムに掲載した時点で効力を生じるものとします。
          重要な変更については、登録メールアドレスへの通知を行います。
        </p>
      </section>

      <section className="pt-2 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          制定日: 2024年4月1日<br />
          最終改定日: 2025年1月1日
        </p>
      </section>
    </div>
  );
}
