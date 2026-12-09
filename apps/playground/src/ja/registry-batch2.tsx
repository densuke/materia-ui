import * as React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Label,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Textarea,
  Toaster,
  Toggle,
  ToggleGroup,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  Window,
  createToaster,
} from '@bruceblay/materia-ui'
import type { DocEntry } from './registry'

// tsconfig に vite/client 型が無いため、型だけ局所的に補う
const BASE = (import.meta as unknown as { env: { BASE_URL: string } }).env.BASE_URL

function AccordionDemo() {
  return (
    <Accordion defaultValue={['wep']} style={{ maxWidth: 460 }}>
      <AccordionItem value="wep">
        <AccordionTrigger>ぶき</AccordionTrigger>
        <AccordionContent>バスターソード ・ ハードエッジ ・ フォースイーター</AccordionContent>
      </AccordionItem>
      <AccordionItem value="arm">
        <AccordionTrigger>ぼうぐ</AccordionTrigger>
        <AccordionContent>ブロンズバングル ・ カーボンバングル ・ クリスタルバングル</AccordionContent>
      </AccordionItem>
      <AccordionItem value="acc">
        <AccordionTrigger>アクセサリ</AccordionTrigger>
        <AccordionContent>パワーリスト ・ リボン ・ リフレクトリング</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}

function AvatarDemo() {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18 }}>
      <Avatar size="sm">
        <AvatarImage src={`${BASE}portraits/cloud.png`} alt="クラウド" />
        <AvatarFallback>クラ</AvatarFallback>
      </Avatar>
      <Avatar size="md">
        <AvatarImage src={`${BASE}portraits/cait-sith.png`} alt="ケット・シー" />
        <AvatarFallback>ケッ</AvatarFallback>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src={`${BASE}portraits/barret.png`} alt="バレット" />
        <AvatarFallback>バレ</AvatarFallback>
      </Avatar>
      <Avatar size="md">
        <AvatarFallback>レッ</AvatarFallback>
      </Avatar>
    </div>
  )
}

function BreadcrumbDemo() {
  return (
    <Window compact>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#menu" onClick={(e) => e.preventDefault()}>
              メニュー
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#equip" onClick={(e) => e.preventDefault()}>
              そうび
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>ぶき</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </Window>
  )
}

function DropdownMenuDemo() {
  const [last, setLast] = React.useState('なし')
  return (
    <div style={{ display: 'grid', placeItems: 'center', gap: 12 }}>
      <DropdownMenu onAction={setLast}>
        <DropdownMenuTrigger>ならびかえ</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>ならびかた</DropdownMenuLabel>
          <DropdownMenuItem value="Field">フィールド</DropdownMenuItem>
          <DropdownMenuItem value="Battle">バトル</DropdownMenuItem>
          <DropdownMenuItem value="Type">しゅるい</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem value="Most">おおいじゅん</DropdownMenuItem>
          <DropdownMenuItem value="Least" disabled>
            すくないじゅん
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <div className="docs-state-readout">さいごのコマンド: {last}</div>
    </div>
  )
}

function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger>アイテムをみる</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>フェニックスの尾</PopoverTitle>
        <PopoverDescription>せんとうふのうの なかまを ふっかつさせる。</PopoverDescription>
        <PopoverClose>とじる</PopoverClose>
      </PopoverContent>
    </Popover>
  )
}

function TableDemo() {
  return (
    <Window style={{ width: '100%', maxWidth: 500 }}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>アイテム</TableHead>
            <TableHead>こうか</TableHead>
            <TableHead numeric>こすう</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>ハイポーション</TableCell>
            <TableCell>HPを 500 かいふく</TableCell>
            <TableCell numeric>52</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>フェニックスの尾</TableCell>
            <TableCell>ふっかつさせる</TableCell>
            <TableCell numeric>7</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>エリクサー</TableCell>
            <TableCell>HPとMPを ぜんかいふく</TableCell>
            <TableCell numeric>6</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Window>
  )
}

function TextareaDemo() {
  const [val, setVal] = React.useState('セクター7スラム。\nセブンスヘブンで あおう。')
  return (
    <Window style={{ width: '100%', maxWidth: 440, display: 'grid', gap: 6 }}>
      <Label htmlFor="field-note">フィールドメモ</Label>
      <Textarea
        id="field-note"
        value={val}
        onChange={(e) => setVal(e.target.value)}
        placeholder="メッセージを かく..."
      />
    </Window>
  )
}

function ToastDemo() {
  const [toaster] = React.useState(() => createToaster())
  React.useEffect(() => () => toaster.dismiss(), [toaster])
  return (
    <>
      <div style={{ display: 'flex', gap: 16 }}>
        <Button
          sound={false}
          onClick={() =>
            toaster('「スナイパーCR」を てにいれた!', {
              description: 'アイテムに くわえられた。',
            })
          }
        >
          トーストをだす
        </Button>
        <Button
          variant="ghost"
          sound={false}
          onClick={() =>
            toaster('ファイル01に セーブした', {
              description: 'ロケット村 ・ 30:30',
              action: { label: 'OK', onAction: () => {} },
            })
          }
        >
          アクションつき
        </Button>
      </div>
      <Toaster toaster={toaster} />
    </>
  )
}

function TooltipDemo() {
  return (
    <div style={{ display: 'flex', gap: 20 }}>
      <Tooltip>
        <TooltipTrigger render={<Button />}>ケアルガ</TooltipTrigger>
        <TooltipContent>ぜんいんの HPを かいふく (MP: 64)</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost" />}>PHS</TooltipTrigger>
        <TooltipContent>パーティよびだしシステム</TooltipContent>
      </Tooltip>
    </div>
  )
}

function ToggleDemo() {
  const [modes, setModes] = React.useState(['restore'])
  return (
    <Window style={{ display: 'grid', gap: 14 }}>
      <div>
        <div className="mako-label--regular" style={{ marginBottom: 4 }}>
          まほうのならび (ふくすうせんたく)
        </div>
        <ToggleGroup
          aria-label="まほうのぶんるい"
          multiple
          value={modes}
          onValueChange={setModes}
        >
          <Toggle value="restore">かいふく</Toggle>
          <Toggle value="attack">こうげき</Toggle>
          <Toggle value="indirect">ほじょ</Toggle>
        </ToggleGroup>
      </div>
      <div className="docs-state-readout">せんたくちゅう: {modes.join(', ') || 'なし'}</div>
    </Window>
  )
}

export const NEW_BATCH_DOCS: DocEntry[] = [
  {
    id: 'accordion',
    name: 'Accordion',
    category: 'components',
    description: 'たたんだり ひらいたりできる、ベベルつきパネルを 縦に並べるコンポーネントです。@ui-sdk/react/accordion を使っています。',
    Preview: AccordionDemo,
    code: `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@bruceblay/materia-ui'

<Accordion defaultValue={['wep']}>
  <AccordionItem value="wep">
    <AccordionTrigger>ぶき</AccordionTrigger>
    <AccordionContent>バスターソード ・ ハードエッジ</AccordionContent>
  </AccordionItem>
</Accordion>`,
  },
  {
    id: 'avatar',
    name: 'Avatar',
    category: 'components',
    description: '角の立った正方形の顔グラフィックです。ドットをくっきり表示し、画像がないときは頭文字を表示します (@ui-sdk/react/avatar)。',
    Preview: AvatarDemo,
    code: `import { Avatar, AvatarImage, AvatarFallback } from '@bruceblay/materia-ui'

<Avatar>
  <AvatarImage src="/portraits/cloud.png" alt="クラウド" />
  <AvatarFallback>クラ</AvatarFallback>
</Avatar>`,
  },
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    category: 'components',
    description: 'くっきりした白い区切りでつなぐ、現在地を示すナビゲーションです。',
    Preview: BreadcrumbDemo,
    code: `import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from '@bruceblay/materia-ui'

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="#">メニュー</BreadcrumbLink></BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem><BreadcrumbPage>ぶき</BreadcrumbPage></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
  },
  {
    id: 'dropdown-menu',
    name: 'Dropdown Menu',
    category: 'components',
    description: 'FF7 のコマンドのように、画面に重なって開くメニューです。@ui-sdk/react/menu を使っています。',
    Preview: DropdownMenuDemo,
    code: `import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@bruceblay/materia-ui'

<DropdownMenu onAction={console.log}>
  <DropdownMenuTrigger>ならびかえ</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem value="Field">フィールド</DropdownMenuItem>
    <DropdownMenuItem value="Battle">バトル</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
  },
  {
    id: 'popover',
    name: 'Popover',
    category: 'components',
    description: 'ボタンのそばに重なって開く、ベベルつきのウィンドウです。@ui-sdk/react/popover を使っています。',
    Preview: PopoverDemo,
    code: `import { Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription, PopoverClose } from '@bruceblay/materia-ui'

<Popover>
  <PopoverTrigger>アイテムをみる</PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>フェニックスの尾</PopoverTitle>
    <PopoverDescription>ふっかつさせる。</PopoverDescription>
    <PopoverClose>Close</PopoverClose>
  </PopoverContent>
</Popover>`,
  },
  {
    id: 'table',
    name: 'Table',
    category: 'components',
    description: '見出しがシアンで、数値の列を右寄せにした、アイテムやステータス用の表です。',
    Preview: TableDemo,
    code: `import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@bruceblay/materia-ui'

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>アイテム</TableHead>
      <TableHead numeric>こすう</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>ハイポーション</TableCell>
      <TableCell numeric>52</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
  },
  {
    id: 'textarea',
    name: 'Textarea',
    category: 'components',
    description: 'ネームエントリー画面のような薄紫の罫線がつく、複数行のテキスト入力です (@ui-sdk/react/textarea)。',
    Preview: TextareaDemo,
    code: `import { Textarea, Label } from '@bruceblay/materia-ui'

<Label htmlFor="note">フィールドメモ</Label>
<Textarea id="note" placeholder="メッセージを かく..." />`,
  },
  {
    id: 'toast',
    name: 'Toast',
    category: 'components',
    description: 'しばらくすると消える、フィールド上の通知バナーです。@ui-sdk/react/toast を使っています。',
    Preview: ToastDemo,
    code: `import { Toaster, createToaster, Button } from '@bruceblay/materia-ui'

const toaster = createToaster()
<Button onClick={() => toaster('「スナイパーCR」を てにいれた!')}>トーストをだす</Button>
<Toaster toaster={toaster} />`,
  },
  {
    id: 'toggle',
    name: 'Toggle',
    category: 'components',
    description: '手袋のカーソルで選択を示す、トグルと ToggleGroup です (@ui-sdk/react/toggle)。',
    Preview: ToggleDemo,
    code: `import { Toggle, ToggleGroup } from '@bruceblay/materia-ui'

<ToggleGroup multiple defaultValue={['restore']}>
  <Toggle value="restore">かいふく</Toggle>
  <Toggle value="attack">こうげき</Toggle>
</ToggleGroup>`,
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    category: 'components',
    description: 'ホバーやフォーカスで表示される、小さなヒントウィンドウです (@ui-sdk/react/tooltip)。',
    Preview: TooltipDemo,
    code: `import { Tooltip, TooltipTrigger, TooltipContent, Button } from '@bruceblay/materia-ui'

<Tooltip>
  <TooltipTrigger render={<Button />}>ケアルガ</TooltipTrigger>
  <TooltipContent>ぜんいんの HPを かいふく</TooltipContent>
</Tooltip>`,
  },
]
