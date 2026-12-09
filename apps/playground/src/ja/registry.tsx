import * as React from 'react'
import {
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Command,
  CommandItem,
  Dialog,
  DialogBox,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Gauge,
  Input,
  Label,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Slider,
  Switch,
  Tab,
  Tabs,
  TabsList,
  TabsPanel,
  Window,
} from '@bruceblay/materia-ui'

import { NEW_BATCH_DOCS } from './registry-batch2'
import { BATCH3_DOCS } from './registry-batch3'
import { BATCH4_DOCS } from './registry-batch4'

export interface DocEntry {
  id: string
  name: string
  category: 'components' | 'demos'
  isNew?: boolean
  description: string
  code: string
  Preview: React.FC
}

function AlertDemo() {
  return (
    <div style={{ display: 'grid', gap: 14, width: '100%', maxWidth: 460 }}>
      <Alert>
        <AlertTitle>アイテムをてにいれた</AlertTitle>
        <AlertDescription>「スナイパーCR」をてにいれた!</AlertDescription>
      </Alert>
      <Alert variant="warning">
        <AlertTitle>HPがすくない</AlertTitle>
        <AlertDescription>クラウドのHPが25%をきっている。</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <AlertTitle>ゲームオーバー......</AlertTitle>
        <AlertDescription>パーティはぜんめつした。</AlertDescription>
      </Alert>
    </div>
  )
}

function AlertDialogDemo() {
  const [result, setResult] = React.useState('そうさをまっています...')
  return (
    <div style={{ display: 'grid', placeItems: 'center', gap: 12 }}>
      <AlertDialog>
        <AlertDialogTrigger>FILE 01 にうわがき</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>セーブデータにうわがきしますか?</AlertDialogTitle>
          <AlertDialogDescription>
            FILE 01 (ロケットうちあげじょうエリア 30:30) のデータがきえます。
          </AlertDialogDescription>
          <div style={{ display: 'flex', gap: 18 }}>
            <AlertDialogAction onClick={() => setResult('FILE 01 にセーブしました。')}>
              はい
            </AlertDialogAction>
            <AlertDialogCancel onClick={() => setResult('キャンセルしました。')}>
              いいえ
            </AlertDialogCancel>
          </div>
        </AlertDialogContent>
      </AlertDialog>
      <div className="docs-state-readout">じょうたい: {result}</div>
    </div>
  )
}

function BadgeDemo() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <Badge>ステータス</Badge>
      <Badge variant="cyan">FILE 01</Badge>
      <Badge variant="yellow">リミットOK</Badge>
      <Badge variant="destructive">戦闘不能</Badge>
    </div>
  )
}

function ButtonDemo() {
  const [clicks, setClicks] = React.useState(0)
  return (
    <div style={{ display: 'grid', gap: 16, placeItems: 'center' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center' }}>
        <Button onClick={() => setClicks((c) => c + 1)}>けってい</Button>
        <Button variant="ghost" onClick={() => setClicks((c) => c + 1)}>
          ゴーストアクション
        </Button>
        <Button variant="destructive" onClick={() => setClicks((c) => c + 1)}>
          にげる
        </Button>
        <Button disabled>セーブ</Button>
      </div>
      <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
        <Button size="sm" onClick={() => setClicks((c) => c + 1)}>ちいさい</Button>
        <Button size="md" onClick={() => setClicks((c) => c + 1)}>ふつう</Button>
        <Button size="lg" onClick={() => setClicks((c) => c + 1)}>おおきい</Button>
      </div>
      <div className="docs-state-readout">クリックかいすう: {clicks}</div>
    </div>
  )
}

function CardDemo() {
  return (
    <Card style={{ width: '100%', maxWidth: 440 }}>
      <CardHeader>
        <div>
          <CardTitle>どうぐや</CardTitle>
          <CardDescription>なにをおかいあげですか?</CardDescription>
        </div>
        <Badge variant="cyan">47957 G</Badge>
      </CardHeader>
      <Separator />
      <CardContent>
        <div className="mako-stat-row">
          <span>ポーション</span>
          <span className="mako-num">50</span>
        </div>
        <div className="mako-stat-row">
          <span>フェニックスの尾</span>
          <span className="mako-num">300</span>
        </div>
        <div className="mako-stat-row">
          <span>テント</span>
          <span className="mako-num">500</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button variant="ghost">かう</Button>
        <Button variant="ghost">うる</Button>
      </CardFooter>
    </Card>
  )
}

function CheckboxDemo() {
  const [allLinked, setAllLinked] = React.useState(true)
  const [autoSave, setAutoSave] = React.useState(false)
  return (
    <Window style={{ display: 'grid', gap: 12, minWidth: 320 }}>
      <Checkbox checked={allLinked} onCheckedChange={setAllLinked}>
        すべてのマテリアをリンク
      </Checkbox>
      <Checkbox checked={autoSave} onCheckedChange={setAutoSave}>
        アイテムをじどうでならびかえ
      </Checkbox>
      <Checkbox disabled>マスターコマンド (ロックちゅう)</Checkbox>
    </Window>
  )
}

function CommandDemo() {
  const [picked, setPicked] = React.useState<string | null>('item')
  return (
    <div style={{ display: 'grid', placeItems: 'center', gap: 12 }}>
      <Window compact style={{ width: 200, paddingLeft: 18 }}>
        <Command
          aria-label="メインメニュー"
          value={picked}
          onValueChange={setPicked}
        >
          <CommandItem value="item">アイテム</CommandItem>
          <CommandItem value="magic">まほう</CommandItem>
          <CommandItem value="materia">マテリア</CommandItem>
          <CommandItem value="equip">そうび</CommandItem>
          <CommandItem value="status">ステータス</CommandItem>
          <CommandItem value="save" disabled>
            セーブ
          </CommandItem>
        </Command>
      </Window>
      <div className="docs-state-readout">
        えらんだもの: {picked ?? 'なし'} (↑ / ↓ と Enter でそうさ)
      </div>
    </div>
  )
}

function DialogDemo() {
  return (
    <div style={{ display: 'grid', gap: 20, placeItems: 'center', width: '100%', maxWidth: 460 }}>
      <Dialog>
        <DialogTrigger>やどやのダイアログをひらく</DialogTrigger>
        <DialogContent>
          <DialogTitle>やどやのしゅじん</DialogTitle>
          <DialogDescription>
            「...いらっしゃいませ。ひとばん100ギルです......」
          </DialogDescription>
          <div style={{ display: 'flex', gap: 18 }}>
            <DialogClose>とまる</DialogClose>
            <DialogClose>とまらない</DialogClose>
          </div>
        </DialogContent>
      </Dialog>

      <DialogBox
        speaker="フィールドメッセージ"
        text="「スナイパーCR」をてにいれた! クリックでもじおくりをスキップ。"
        typewriter
        style={{ width: '100%' }}
      />
    </div>
  )
}

function InputDemo() {
  const [name, setName] = React.useState('クラウド')
  return (
    <div style={{ display: 'grid', gap: 0, width: '100%', maxWidth: 460 }}>
      <Window compact>
        <Label htmlFor="hero-name" style={{ color: 'var(--mako-ink)', margin: 0 }}>
          なまえをにゅうりょくしてください。
        </Label>
      </Window>
      <Window style={{ display: 'flex', alignItems: 'center', gap: 22, padding: '14px 20px' }}>
        <div className="mako-portrait" style={{ width: 74, height: 82, flexShrink: 0 }}>
          <img src={`${import.meta.env.BASE_URL}portraits/cloud.png`} alt="クラウド" />
        </div>
        <div style={{ flex: 1 }}>
          <Input
            id="hero-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="なまえをいれる"
          />
        </div>
      </Window>
    </div>
  )
}

function ProgressDemo() {
  const [val, setVal] = React.useState(68)
  return (
    <div style={{ display: 'grid', gap: 16, width: '100%', maxWidth: 420 }}>
      <Window style={{ display: 'grid', gap: 14 }}>
        <Gauge variant="hp" label="HP" value={Math.round((val / 100) * 2345)} max={2345} />
        <Gauge variant="mp" label="MP" value={Math.round((val / 100) * 559)} max={559} />
        <Progress variant="exp" label="つぎのレベルまで" value={val} />
        <Progress variant="limit" label="リミット" value={val} />
        <Progress variant="atb" label="TIME" value={val} />
      </Window>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
        <Button size="sm" onClick={() => setVal((v) => Math.max(0, v - 20))}>
          -20%
        </Button>
        <Button size="sm" onClick={() => setVal((v) => Math.min(100, v + 20))}>
          +20%
        </Button>
      </div>
    </div>
  )
}

function RadioGroupDemo() {
  const [atb, setAtb] = React.useState('recommended')
  const [slot, setSlot] = React.useState('slot1')
  return (
    <Window style={{ display: 'grid', gap: 20, minWidth: 380 }}>
      <div>
        <div className="mako-label--regular" style={{ marginBottom: 6 }}>
          ATBモード
        </div>
        <RadioGroup
          aria-label="ATBモード"
          orientation="horizontal"
          value={atb}
          onValueChange={setAtb}
        >
          <RadioGroupItem value="active">アクティブ</RadioGroupItem>
          <RadioGroupItem value="recommended">おすすめ</RadioGroupItem>
          <RadioGroupItem value="wait">ウェイト</RadioGroupItem>
        </RadioGroup>
      </div>
      <Separator />
      <div>
        <div className="mako-label--regular" style={{ marginBottom: 6 }}>
          メモリーカード
        </div>
        <RadioGroup aria-label="メモリーカードスロット" value={slot} onValueChange={setSlot}>
          <RadioGroupItem value="slot1">スロット1</RadioGroupItem>
          <RadioGroupItem value="slot2">スロット2</RadioGroupItem>
        </RadioGroup>
      </div>
    </Window>
  )
}

function SelectDemo() {
  const [sort, setSort] = React.useState<string | null>('field')
  return (
    <div style={{ display: 'grid', placeItems: 'center', gap: 12 }}>
      <Select value={sort} onValueChange={setSort}>
        <SelectTrigger aria-label="アイテムのならびかえ">
          <SelectValue placeholder="ならびかえ..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="customize">カスタマイズ</SelectItem>
          <SelectItem value="field">フィールド</SelectItem>
          <SelectItem value="battle">せんとう</SelectItem>
          <SelectItem value="throw">なげる</SelectItem>
          <SelectItem value="type">しゅるい</SelectItem>
          <SelectItem value="name">なまえ</SelectItem>
          <SelectItem value="most">おおいじゅん</SelectItem>
          <SelectItem value="least">すくないじゅん</SelectItem>
        </SelectContent>
      </Select>
      <div className="docs-state-readout">えらんだもの: {sort}</div>
    </div>
  )
}

function SeparatorDemo() {
  return (
    <Window style={{ width: '100%', maxWidth: 460, display: 'grid', gap: 8 }}>
      <div>ギルとアイテムをてにいれた。</div>
      <Separator />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 14, alignItems: 'center' }}>
        <div className="mako-stat-row">
          <span>てにいれたギル</span>
          <span className="mako-num">625G</span>
        </div>
        <Separator orientation="vertical" />
        <div className="mako-stat-row">
          <span>ギル</span>
          <span className="mako-num">67256G</span>
        </div>
      </div>
    </Window>
  )
}

function SliderDemo() {
  const [battleSpeed, setBattleSpeed] = React.useState(52)
  const [msgSpeed, setMsgSpeed] = React.useState(70)
  return (
    <Window style={{ display: 'grid', gap: 14, width: '100%', maxWidth: 520 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 1fr', gap: 12, alignItems: 'center' }}>
        <span className="mako-label--regular">せんとうスピード</span>
        <Slider
          aria-label="せんとうスピード"
          minLabel="はやい"
          maxLabel="おそい"
          value={battleSpeed}
          onValueChange={setBattleSpeed}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 1fr', gap: 12, alignItems: 'center' }}>
        <span className="mako-label--regular">フィールドメッセージ</span>
        <Slider
          aria-label="フィールドメッセージのスピード"
          minLabel="はやい"
          maxLabel="おそい"
          value={msgSpeed}
          onValueChange={setMsgSpeed}
        />
      </div>
      <div className="docs-state-readout">
        せんとう: {battleSpeed} ・ フィールドメッセージ: {msgSpeed}
      </div>
    </Window>
  )
}

function SwitchDemo() {
  const [stereo, setStereo] = React.useState(true)
  const [memory, setMemory] = React.useState(false)
  return (
    <Window style={{ display: 'grid', gap: 12, minWidth: 360 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', alignItems: 'center' }}>
        <span className="mako-label--regular">サウンド</span>
        <Switch
          aria-label="サウンド"
          offLabel="モノラル"
          onLabel="ステレオ"
          checked={stereo}
          onCheckedChange={setStereo}
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', alignItems: 'center' }}>
        <span className="mako-label--regular">カーソル</span>
        <Switch
          aria-label="カーソル"
          offLabel="しょきち"
          onLabel="きおく"
          checked={memory}
          onCheckedChange={setMemory}
        />
      </div>
    </Window>
  )
}

function TabsDemo() {
  return (
    <div style={{ width: '100%', maxWidth: 460 }}>
      <Tabs defaultValue="use">
        <TabsList aria-label="アイテムタブ">
          <Tab value="use">つかう</Tab>
          <Tab value="arrange">ならびかえ</Tab>
          <Tab value="key">たいせつなもの</Tab>
        </TabsList>
        <TabsPanel value="use">
          <div className="mako-stat-row">
            <span>ハイポーション</span>
            <span className="mako-num">: 52</span>
          </div>
          <div className="mako-stat-row">
            <span>フェニックスの尾</span>
            <span className="mako-num">: 7</span>
          </div>
        </TabsPanel>
        <TabsPanel value="arrange">フィールド、せんとう、しゅるい、なまえのじゅんにならびかえます。</TabsPanel>
        <TabsPanel value="key">ダイマテリア ・ つきのたてごと ・ かなめいし</TabsPanel>
      </Tabs>
    </div>
  )
}

const BASE_DOCS: DocEntry[] = [
  {
    id: 'alert',
    name: 'Alert',
    category: 'components',
    description: 'フィールドの通知バナーです。デフォルト、warning (黄)、destructive (赤) の3種類があります。',
    Preview: AlertDemo,
    code: `import { Alert, AlertTitle, AlertDescription } from '@bruceblay/materia-ui'

<Alert>
  <AlertTitle>アイテムをてにいれた</AlertTitle>
  <AlertDescription>「スナイパーCR」をてにいれた!</AlertDescription>
</Alert>`,
  },
  {
    id: 'alert-dialog',
    name: 'Alert Dialog',
    category: 'components',
    description: '@ui-sdk/react/alert-dialog を使った確認ダイアログです。フォーカスを閉じ込め、「はい」「いいえ」を手のカーソルで選びます。',
    Preview: AlertDialogDemo,
    code: `import {
  AlertDialog, AlertDialogTrigger, AlertDialogContent,
  AlertDialogTitle, AlertDialogDescription,
  AlertDialogAction, AlertDialogCancel,
} from '@bruceblay/materia-ui'

<AlertDialog>
  <AlertDialogTrigger>FILE 01 にうわがき</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogTitle>セーブデータにうわがきしますか?</AlertDialogTitle>
    <AlertDialogDescription>FILE 01 のデータがきえます。</AlertDialogDescription>
    <AlertDialogAction>はい</AlertDialogAction>
    <AlertDialogCancel>いいえ</AlertDialogCancel>
  </AlertDialogContent>
</AlertDialog>`,
  },
  {
    id: 'badge',
    name: 'Badge',
    category: 'components',
    description: 'FF7 の画面すみのタイトルや FILE ラベルをモチーフにした、小さな面取りのステータスプレートです。',
    Preview: BadgeDemo,
    code: `import { Badge } from '@bruceblay/materia-ui'

<Badge>ステータス</Badge>
<Badge variant="cyan">FILE 01</Badge>
<Badge variant="yellow">リミットOK</Badge>
<Badge variant="destructive">戦闘不能</Badge>`,
  },
  {
    id: 'button',
    name: 'Button',
    category: 'components',
    description: '枠つきの面取りボタンと、ゴーストのコマンドアクションです。ホバーやフォーカスで、ドット絵から取り出した FF7 の手袋カーソルが出ます。',
    Preview: ButtonDemo,
    code: `import { Button } from '@bruceblay/materia-ui'

<Button>けってい</Button>
<Button variant="ghost">ゴーストアクション</Button>
<Button variant="destructive">にげる</Button>
<Button disabled>セーブ</Button>`,
  },
  {
    id: 'card',
    name: 'Card',
    category: 'components',
    description: '円筒形の面取りがついた、枠いっぱいのウィンドウです。Header、Title、Description、Content、Footer を組み合わせて使います。',
    Preview: CardDemo,
    code: `import { Card, CardHeader, CardTitle, CardContent, CardFooter, Separator } from '@bruceblay/materia-ui'

<Card>
  <CardHeader>
    <CardTitle>どうぐや</CardTitle>
  </CardHeader>
  <Separator />
  <CardContent>ポーション ・ 50G</CardContent>
  <CardFooter>かう / うる</CardFooter>
</Card>`,
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    category: 'components',
    description: 'アクセシブルな @ui-sdk/react/checkbox です。ドット絵から取り出した空のマテリアスロットで表示し、チェックすると光る玉がはまります。',
    Preview: CheckboxDemo,
    code: `import { Checkbox } from '@bruceblay/materia-ui'

<Checkbox defaultChecked>すべてのマテリアをリンク</Checkbox>`,
  },
  {
    id: 'command',
    name: 'Command',
    category: 'components',
    description: '@ui-sdk/react/listbox を使った、キーボード操作優先のコマンドメニューです。手袋の手のカーソルが項目に重なります。',
    Preview: CommandDemo,
    code: `import { Window, Command, CommandItem } from '@bruceblay/materia-ui'

<Window compact>
  <Command aria-label="メインメニュー" onValueChange={console.log}>
    <CommandItem value="item">アイテム</CommandItem>
    <CommandItem value="magic">まほう</CommandItem>
    <CommandItem value="save" disabled>セーブ</CommandItem>
  </Command>
</Window>`,
  },
  {
    id: 'dialog',
    name: 'Dialog',
    category: 'components',
    description: 'モーダルダイアログ (@ui-sdk/react/dialog) と、RPG のフィールド会話用のもじおくり付き DialogBox です。',
    Preview: DialogDemo,
    code: `import { DialogBox } from '@bruceblay/materia-ui'

<DialogBox
  speaker="やどやのしゅじん"
  text="...いらっしゃいませ。ひとばん100ギルです......"
  typewriter
/>`,
  },
  {
    id: 'input',
    name: 'Input',
    category: 'components',
    description: 'FF7 のなまえ入力画面を再現しています。ウィンドウのグラデーションの上に透明な入力欄を置き、青むらさきの下線を区切って表示します。',
    Preview: InputDemo,
    code: `import { Input, Label } from '@bruceblay/materia-ui'

<Label htmlFor="hero-name">なまえをにゅうりょくしてください。</Label>
<Input id="hero-name" defaultValue="クラウド" />`,
  },
  {
    id: 'progress',
    name: 'Progress',
    category: 'components',
    description: 'FF7 の HP / MP の光る下線と、3px の金属ケースに入った EXP、リミット、ATB の進行バーです (@ui-sdk/react/progress)。',
    Preview: ProgressDemo,
    code: `import { Progress, Gauge } from '@bruceblay/materia-ui'

<Gauge variant="hp" label="HP" value={2345} max={2345} />
<Progress variant="exp" label="つぎのレベルまで" value={68} />
<Progress variant="limit" label="リミット" value={68} />`,
  },
  {
    id: 'radio-group',
    name: 'Radio Group',
    category: 'components',
    description: '縦または横に並べる選択リストです (@ui-sdk/react/radio)。選んだ項目を手袋の手のカーソルで示します。',
    Preview: RadioGroupDemo,
    code: `import { RadioGroup, RadioGroupItem } from '@bruceblay/materia-ui'

<RadioGroup orientation="horizontal" defaultValue="recommended">
  <RadioGroupItem value="active">アクティブ</RadioGroupItem>
  <RadioGroupItem value="recommended">おすすめ</RadioGroupItem>
  <RadioGroupItem value="wait">ウェイト</RadioGroupItem>
</RadioGroup>`,
  },
  {
    id: 'select',
    name: 'Select',
    category: 'components',
    description: 'FF7 のアイテムならびかえをモデルにした、重なって浮かぶポップアップメニューです (@ui-sdk/react/select)。',
    Preview: SelectDemo,
    code: `import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@bruceblay/materia-ui'

<Select defaultValue="field">
  <SelectTrigger aria-label="ならびかえ">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="field">フィールド</SelectItem>
    <SelectItem value="battle">せんとう</SelectItem>
    <SelectItem value="type">しゅるい</SelectItem>
  </SelectContent>
</Select>`,
  },
  {
    id: 'separator',
    name: 'Separator',
    category: 'components',
    description: '横または縦の、銀色の金属ふうの面取りがついた区切り線です (@ui-sdk/react/separator)。',
    Preview: SeparatorDemo,
    code: `import { Separator } from '@bruceblay/materia-ui'

<Separator />
<Separator orientation="vertical" />`,
  },
  {
    id: 'slider',
    name: 'Slider',
    category: 'components',
    description: 'コンフィグ画面を忠実に再現した、半透明のスレート色のレールと、ドット絵から取り出した金属のブロック型つまみのスライダーです (@ui-sdk/react/slider)。',
    Preview: SliderDemo,
    code: `import { Slider } from '@bruceblay/materia-ui'

<Slider
  aria-label="せんとうスピード"
  minLabel="はやい"
  maxLabel="おそい"
  defaultValue={52}
/>`,
  },
  {
    id: 'switch',
    name: 'Switch',
    category: 'components',
    description: 'コンフィグ画面ふうの2択トグルです (モノラル / ステレオ、しょきち / きおく)。@ui-sdk/react/switch を使っています。',
    Preview: SwitchDemo,
    code: `import { Switch } from '@bruceblay/materia-ui'

<Switch
  aria-label="サウンド"
  offLabel="モノラル"
  onLabel="ステレオ"
  defaultChecked
/>`,
  },
  {
    id: 'tabs',
    name: 'Tabs',
    category: 'components',
    description: 'FF7 のアイテム画面 (つかう / たいせつなもの) をモデルにした、タブのバーとパネルです (@ui-sdk/react/tabs)。',
    Preview: TabsDemo,
    code: `import { Tabs, TabsList, Tab, TabsPanel } from '@bruceblay/materia-ui'

<Tabs defaultValue="use">
  <TabsList aria-label="アイテムタブ">
    <Tab value="use">つかう</Tab>
    <Tab value="key">たいせつなもの</Tab>
  </TabsList>
  <TabsPanel value="use">ハイポーション : 52</TabsPanel>
  <TabsPanel value="key">つきのたてごと</TabsPanel>
</Tabs>`,
  },
]

export const DOCS: DocEntry[] = [
  ...[
    ...BASE_DOCS.filter((d) => d.category === 'components'),
    ...NEW_BATCH_DOCS,
    ...BATCH3_DOCS,
    ...BATCH4_DOCS,
  ].sort((a, b) => a.name.localeCompare(b.name)),
  ...BASE_DOCS.filter((d) => d.category === 'demos'),
]
