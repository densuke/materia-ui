import * as React from 'react'
import {
  Button,
  ButtonGroup,
  Calendar,
  Chart,
  Command,
  CommandItem,
  DataTable,
  DatePicker,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Input,
  InputGroup,
  InputGroupAddon,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
  ResizablePanelGroup,
  Window,
  type ChartDatum,
  type DataTableColumn,
} from '@bruceblay/materia-ui'
import type { DocEntry } from './registry'

function ButtonGroupDemo() {
  const [selected, setSelected] = React.useState('たたかう')
  return (
    <div style={{ display: 'grid', gap: 16, placeItems: 'center' }}>
      <ButtonGroup>
        <Button onClick={() => setSelected('たたかう')}>たたかう</Button>
        <Button onClick={() => setSelected('まほう')}>まほう</Button>
        <Button onClick={() => setSelected('アイテム')}>アイテム</Button>
      </ButtonGroup>
      <span className="mako-muted">最後に押したボタン: {selected}</span>
    </div>
  )
}

function CalendarDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date())
  return (
    <div style={{ display: 'grid', gap: 12, placeItems: 'center', width: '100%' }}>
      <Calendar selected={date} onSelect={setDate} />
      <span className="mako-muted">
        えらんだ日:{' '}
        {date
          ? date.toLocaleDateString('ja-JP', {
              weekday: 'short',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })
          : 'なし'}
      </span>
    </div>
  )
}

const PARTY_CHART_DATA: ChartDatum[] = [
  { label: 'HP', value: 84, max: 100, variant: 'hp', valueText: '2345' },
  { label: 'MP', value: 68, max: 100, variant: 'mp', valueText: '559' },
  { label: 'EXP', value: 76, max: 100, variant: 'exp', valueText: '76%' },
  { label: 'LIMIT', value: 100, max: 100, variant: 'limit', valueText: 'MAX' },
  { label: 'TIME', value: 92, max: 100, variant: 'atb', valueText: '92%' },
]

const MATERIA_CHART_DATA: ChartDatum[] = [
  { label: 'ほのお', value: 100, max: 100, variant: 'limit', valueText: 'マスター' },
  { label: 'こおり', value: 64, max: 100, variant: 'hp', valueText: 'Lv.2' },
  { label: 'かいふく', value: 88, max: 100, variant: 'mp', valueText: 'Lv.3' },
  { label: 'ぜんたい', value: 45, max: 100, variant: 'exp', valueText: 'Lv.2' },
  { label: 'かみなり', value: 78, max: 100, variant: 'atb', valueText: 'Lv.3' },
]

function ChartDemo() {
  const [mode, setMode] = React.useState<'party' | 'materia'>('party')
  return (
    <div style={{ display: 'grid', gap: 14, width: '100%', maxWidth: 480 }}>
      <ButtonGroup>
        <Button onClick={() => setMode('party')}>バトルステータス</Button>
        <Button onClick={() => setMode('materia')}>マテリアの成長</Button>
      </ButtonGroup>
      <Chart
        title={mode === 'party' ? 'クラウド・バトルゲージ' : 'そうびマテリアのAP'}
        data={mode === 'party' ? PARTY_CHART_DATA : MATERIA_CHART_DATA}
      />
    </div>
  )
}

interface InventoryItem extends Record<string, unknown> {
  name: string
  category: string
  price: number
  qty: number
}

const INVENTORY_ROWS: InventoryItem[] = [
  { name: 'バスターソード', category: 'ぶき', price: 1500, qty: 1 },
  { name: 'ハードエッジ', category: 'ぶき', price: 3200, qty: 1 },
  { name: 'ガトリングガン', category: 'ぶき', price: 1400, qty: 1 },
  { name: 'フォースイーター', category: 'ぶき', price: 2200, qty: 1 },
  { name: 'ハイポーション', category: 'アイテム', price: 300, qty: 52 },
  { name: 'フェニックスの尾', category: 'アイテム', price: 300, qty: 18 },
  { name: 'エーテル', category: 'アイテム', price: 1500, qty: 12 },
  { name: 'エリクサー', category: 'アイテム', price: 9999, qty: 4 },
]

const INVENTORY_COLS: DataTableColumn<InventoryItem>[] = [
  { key: 'name', header: 'なまえ', sortable: true },
  { key: 'category', header: 'しゅるい', sortable: true },
  {
    key: 'price',
    header: 'ギル',
    sortable: true,
    align: 'right',
    render: (row) => <span>{row.price}</span>,
  },
  {
    key: 'qty',
    header: 'こすう',
    sortable: true,
    align: 'right',
    render: (row) => <span>{row.qty}</span>,
  },
]

function DataTableDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 580 }}>
      <DataTable
        columns={INVENTORY_COLS}
        data={INVENTORY_ROWS}
        filterKey="name"
        filterPlaceholder="アイテムをしぼりこむ..."
        pageSize={4}
      />
    </div>
  )
}

function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date(1997, 0, 31))
  return (
    <div style={{ display: 'grid', gap: 12, placeItems: 'center' }}>
      <DatePicker value={date} onValueChange={setDate} />
      <span className="mako-muted">
        作戦決行日: {date ? date.toLocaleDateString('ja-JP') : 'みせってい'}
      </span>
    </div>
  )
}

function FieldDemo() {
  const [name, setName] = React.useState('クラウド')
  const [gil, setGil] = React.useState('99999')
  const tooHigh = Number(gil) > 47957
  return (
    <Window style={{ width: '100%', maxWidth: 420, display: 'grid', gap: 18 }}>
      <Field>
        <FieldLabel htmlFor="field-name">キャラクターの名前</FieldLabel>
        <Input
          id="field-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <FieldDescription>バトル画面とメニュー画面に表示されます。</FieldDescription>
      </Field>

      <Field>
        <FieldLabel htmlFor="field-gil">おみせでの入札 (ギル)</FieldLabel>
        <Input
          id="field-gil"
          value={gil}
          onChange={(e) => setGil(e.target.value)}
        />
        {tooHigh ? (
          <FieldError>ギルが たりません (所持金: 47957 ギル)。</FieldError>
        ) : (
          <FieldDescription>パーティのギルの範囲内です。</FieldDescription>
        )}
      </Field>
    </Window>
  )
}

function InputGroupDemo() {
  const [amount, setAmount] = React.useState('1500')
  return (
    <Window style={{ width: '100%', maxWidth: 420, display: 'grid', gap: 14 }}>
      <FieldLabel htmlFor="ig-gil">かけ金</FieldLabel>
      <InputGroup>
        <InputGroupAddon>ギル</InputGroupAddon>
        <Input
          id="ig-gil"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <Button size="sm" onClick={() => setAmount('9999')}>
          MAX
        </Button>
      </InputGroup>
    </Window>
  )
}

function NavigationMenuDemo() {
  const [dest, setDest] = React.useState('行き先をえらんでください')
  return (
    <div
      style={{
        display: 'grid',
        gap: 12,
        placeItems: 'center',
        alignContent: 'start',
        minHeight: 260,
        paddingTop: 8,
      }}
    >
      <NavigationMenu>
        <NavigationMenuItem value="party">
          <NavigationMenuTrigger>パーティ</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div style={{ display: 'grid', gap: 4 }}>
              <NavigationMenuLink
                href="#status"
                onClick={(e) => {
                  e.preventDefault()
                  setDest('パーティ -> ステータス')
                }}
              >
                <span>ステータス</span>
                <span className="mako-muted">HP、MP、リミットレベルを見る</span>
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#materia"
                onClick={(e) => {
                  e.preventDefault()
                  setDest('パーティ -> マテリア')
                }}
              >
                <span>マテリア</span>
                <span className="mako-muted">まほう、サポート、しょうかんをつなぐ</span>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="world">
          <NavigationMenuTrigger>ばしょ</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div style={{ display: 'grid', gap: 4 }}>
              <NavigationMenuLink
                href="#midgar"
                onClick={(e) => {
                  e.preventDefault()
                  setDest('ばしょ -> ミッドガル')
                }}
              >
                <span>ミッドガル</span>
                <span className="mako-muted">7番街スラムと神羅本社</span>
              </NavigationMenuLink>
              <NavigationMenuLink
                href="#gold-saucer"
                onClick={(e) => {
                  e.preventDefault()
                  setDest('ばしょ -> ゴールドソーサー')
                }}
              >
                <span>ゴールドソーサー</span>
                <span className="mako-muted">バトルスクエアとチョコボレース</span>
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenu>
      <span className="mako-muted">{dest}</span>
    </div>
  )
}

function ResizableDemo() {
  const [selected, setSelected] = React.useState<string>('バスターソード')
  const details: Record<string, { stats: string; notes: string }> = {
    'バスターソード': {
      stats: 'こうげき+18・2連結スロット・成長: ふつう',
      notes: 'クラウドが最初から持っている大剣。序盤のマテリアの組み合わせに向いています。',
    },
    Hardedge: {
      stats: 'こうげき+32・4スロット (1連結)・成長: ふつう',
      notes: '神羅本社でソルジャー3rdから奪った剣。物理攻撃力が高い。',
    },
    'フォースイーター': {
      stats: 'こうげき+36・3スロット (連結なし)・成長: 2倍',
      notes: '戦闘のたびに、そうびしたマテリアのAPが2倍になります。',
    },
  }
  return (
    <ResizablePanelGroup
      direction="vertical"
      defaultSplit={62}
      bareFirst
      style={{ width: '100%', maxWidth: 600, height: 320 }}
    >
      <ResizablePanelGroup
        direction="horizontal"
        defaultSplit={42}
        style={{ width: '100%', height: '100%', minHeight: 0 }}
      >
        <Command
          aria-label="ぶき"
          value={selected}
          onValueChange={(v) => {
            if (v) setSelected(v)
          }}
        >
          <CommandItem value="バスターソード">バスターソード</CommandItem>
          <CommandItem value="ハードエッジ">ハードエッジ</CommandItem>
          <CommandItem value="フォースイーター">フォースイーター</CommandItem>
        </Command>
        <div style={{ display: 'grid', gap: 6 }}>
          <div style={{ color: 'var(--mako-ink-label)' }}>{selected}</div>
          <div>{details[selected].stats}</div>
        </div>
      </ResizablePanelGroup>

      <div style={{ display: 'grid', gap: 4 }}>
        <div style={{ color: 'var(--mako-ink-label)' }}>せつめい</div>
        <div>{details[selected].notes}</div>
        <div className="mako-muted">
          たてや よこの金属の境目をドラッグして、大きさを変えられます。
        </div>
      </div>
    </ResizablePanelGroup>
  )
}

export const BATCH4_DOCS: DocEntry[] = [
  {
    id: 'button-group',
    name: 'Button Group',
    category: 'components',
    description:
      '金属の枠線を共有する、横または縦に連結した FF7 風のベベルボタングループです。',
    Preview: ButtonGroupDemo,
    code: `import { Button, ButtonGroup } from '@bruceblay/materia-ui'

<ButtonGroup>
  <Button>たたかう</Button>
  <Button>まほう</Button>
  <Button>アイテム</Button>
</ButtonGroup>`,
  },
  {
    id: 'calendar',
    name: 'Calendar',
    category: 'components',
    description:
      'FF7 風の月間カレンダーです。くっきりしたピクセルの月移動、Silkscreen の曜日見出し、シアンの下線で示す今日、こうかおんに対応しています。',
    Preview: CalendarDemo,
    code: `import { Calendar } from '@bruceblay/materia-ui'

<Calendar selected={date} onSelect={setDate} />`,
  },
  {
    id: 'chart',
    name: 'Chart',
    category: 'components',
    description:
      'FF7 の金属ベベルのゲージ (HP、MP、EXP、脈打つリミット、ATB) を使った縦棒グラフです。数値は等幅で表示されます。',
    Preview: ChartDemo,
    code: `import { Chart } from '@bruceblay/materia-ui'

<Chart
  title="クラウド・バトルゲージ"
  data={[
    { label: 'HP', value: 84, variant: 'hp', valueText: '2345' },
    { label: 'MP', value: 68, variant: 'mp', valueText: '559' },
    { label: 'LIMIT', value: 100, variant: 'limit', valueText: 'MAX' },
  ]}
/>`,
  },
  {
    id: 'data-table',
    name: 'Data Table',
    category: 'components',
    description:
      '並べ替え、検索、ページ分割ができる FF7 風のデータテーブルです。Window、Input、Table、Pagination を組み合わせています。',
    Preview: DataTableDemo,
    code: `import { DataTable } from '@bruceblay/materia-ui'

<DataTable
  columns={[
    { key: 'name', header: 'なまえ', sortable: true },
    { key: 'price', header: 'ギル', sortable: true, align: 'right' },
  ]}
  data={rows}
  filterKey="name"
  pageSize={4}
/>`,
  },
  {
    id: 'date-picker',
    name: 'Date Picker',
    category: 'components',
    description:
      'FF7 風のボタンを押すと開くポップオーバーの日付選択です。Calendar のグリッドとこうかおんを組み合わせています。',
    Preview: DatePickerDemo,
    code: `import { DatePicker } from '@bruceblay/materia-ui'

<DatePicker value={date} onValueChange={setDate} />`,
  },
  {
    id: 'field',
    name: 'Field',
    category: 'components',
    description:
      'FieldLabel、入力部品、FieldDescription、FF7 の赤い FieldError による警告をまとめた、アクセシブルなフォーム項目のラッパーです。',
    Preview: FieldDemo,
    code: `import { Field, FieldLabel, FieldDescription, FieldError, Input } from '@bruceblay/materia-ui'

<Field>
  <FieldLabel htmlFor="name">キャラクターの名前</FieldLabel>
  <Input id="name" defaultValue="クラウド" />
  <FieldDescription>バトルメニューに表示されます。</FieldDescription>
</Field>`,
  },
  {
    id: 'input-group',
    name: 'Input Group',
    category: 'components',
    description:
      'ネームエントリー風の下線つき入力です。前後に付く文字の飾りや操作ボタンと組み合わせられます。',
    Preview: InputGroupDemo,
    code: `import { InputGroup, InputGroupAddon, Input, Button } from '@bruceblay/materia-ui'

<InputGroup>
  <InputGroupAddon>ギル</InputGroupAddon>
  <Input defaultValue="1500" />
  <Button size="sm">MAX</Button>
</InputGroup>`,
  },
  {
    id: 'navigation-menu',
    name: 'Navigation Menu',
    category: 'components',
    description:
      'FF7 のコマンドを模した上部のナビゲーションバーです。リッチなドロップダウンパネル、ピクセルの手のカーソル、Escape キーで閉じる操作に対応しています。',
    Preview: NavigationMenuDemo,
    code: `import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from '@bruceblay/materia-ui'

<NavigationMenu>
  <NavigationMenuItem value="party">
    <NavigationMenuTrigger>パーティ</NavigationMenuTrigger>
    <NavigationMenuContent>
      <NavigationMenuLink href="#status">ステータス</NavigationMenuLink>
    </NavigationMenuContent>
  </NavigationMenuItem>
</NavigationMenu>`,
  },
  {
    id: 'resizable',
    name: 'Resizable',
    category: 'components',
    description:
      '入れ子にできる、横と縦の FF7 風の分割レイアウトです。ドラッグできる幅 10px の二重の金属の境目と、矢印キーでの大きさ変更に対応しています。',
    Preview: ResizableDemo,
    code: `import { ResizablePanelGroup } from '@bruceblay/materia-ui'

<ResizablePanelGroup defaultSplit={42}>
  <div>左のパネル</div>
  <div>右のパネル</div>
</ResizablePanelGroup>`,
  },
]
