import * as React from 'react'
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  Command,
  CommandItem,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
  Gauge,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
  Pagination,
  Skeleton,
  Spinner,
  Window,
} from '@bruceblay/materia-ui'
import type { DocEntry } from './registry'

function CollapsibleDemo() {
  return (
    <Collapsible defaultOpen style={{ width: '100%', maxWidth: 440 }}>
      <CollapsibleTrigger>そうびのしょうさい</CollapsibleTrigger>
      <CollapsibleContent>
        <div style={{ display: 'grid', gap: 4 }}>
          <div>ぶき・バスターソード (こうげき +18)</div>
          <div>ぼうぐ・ブロンズバングル (ぼうぎょ +8)</div>
          <div>アクセサリ・パワーリスト (ちから +10)</div>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}

function ComboboxDemo() {
  const [value, setValue] = React.useState<string | null>('ファイア')
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 360 }}>
      <Window>
        <Combobox value={value} onValueChange={setValue}>
          <ComboboxLabel>マテリアをそうび</ComboboxLabel>
          <ComboboxInput placeholder="マテリアをさがす..." />
          <ComboboxContent>
            <ComboboxItem value="ファイア">ファイア</ComboboxItem>
            <ComboboxItem value="ブリザド">ブリザド</ComboboxItem>
            <ComboboxItem value="サンダー">サンダー</ComboboxItem>
            <ComboboxItem value="ケアル">ケアル</ComboboxItem>
            <ComboboxItem value="ぜんたいか">ぜんたいか</ComboboxItem>
            <ComboboxItem value="てきわざ">てきわざ</ComboboxItem>
            <ComboboxItem value="バハムート">バハムート</ComboboxItem>
          </ComboboxContent>
        </Combobox>
      </Window>
      <span className="mako-muted">えらんだもの: {value ?? 'なし'}</span>
    </div>
  )
}

function ContextMenuDemo() {
  const [action, setAction] = React.useState('うえのパネルを右クリックしてください')
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 420 }}>
      <ContextMenu onAction={(val) => setAction(`コマンド: ${val}`)}>
        <ContextMenuTrigger>
          <Window>
            <div style={{ textAlign: 'center', padding: '14px 8px' }}>
              <div>バスターソード</div>
              <div className="mako-muted">右クリックでコマンド</div>
            </div>
          </Window>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem value="そうび">そうび</ContextMenuItem>
          <ContextMenuItem value="マテリア">マテリア</ContextMenuItem>
          <ContextMenuItem value="ならびかえ">ならびかえ</ContextMenuItem>
          <ContextMenuSeparator />
          <ContextMenuItem value="はずす">はずす</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <span className="mako-muted">{action}</span>
    </div>
  )
}

const DRAWER_PARTY = [
  {
    name: 'クラウド',
    fallback: 'ク',
    avatar: `${import.meta.env.BASE_URL}portraits/cloud.png`,
    lv: 36,
    hp: 1756,
    maxHp: 1756,
    mp: 263,
    maxMp: 263,
    limit: 100,
  },
  {
    name: 'バレット',
    fallback: 'バ',
    avatar: `${import.meta.env.BASE_URL}portraits/barret.png`,
    lv: 34,
    hp: 1840,
    maxHp: 1960,
    mp: 198,
    maxMp: 215,
    limit: 68,
  },
  {
    name: 'ケット・シー',
    fallback: 'ケ',
    avatar: `${import.meta.env.BASE_URL}portraits/cait-sith.png`,
    lv: 31,
    hp: 1210,
    maxHp: 1620,
    mp: 240,
    maxMp: 280,
    limit: 34,
  },
] as const

const BATTLE_HUD_PARTY = [
  { name: 'クラウド', hp: 2345, maxHp: 2345, mp: 559, maxMp: 559, limit: 22, atb: 100 },
  { name: 'ケット・シー', hp: 2080, maxHp: 2080, mp: 590, maxMp: 590, limit: 100, atb: 92 },
  { name: 'バレット', hp: 2067, maxHp: 2067, mp: 458, maxMp: 458, limit: 70, atb: 84 },
] as const

const HUD_COL_HEADER: React.CSSProperties = {
  fontFamily: 'var(--mako-font-label)',
  fontSize: 13,
  letterSpacing: '0.04em',
  color: '#dce8f6',
  textShadow: '2px 2px 0 #000',
  lineHeight: 1,
}

function DrawerDemo() {
  const [battleAction, setBattleAction] = React.useState('クラウドはじゅんびOK')
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
      <Drawer side="right">
        <DrawerTrigger>パーティステータス</DrawerTrigger>
        <DrawerContent frameless>
          <Window compact>
            <DrawerTitle>いまのパーティ</DrawerTitle>
            <DrawerDescription className="mako-muted">
              セクター7・3人がじゅんびOK
            </DrawerDescription>
          </Window>

          <Window
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <div style={{ display: 'grid', gap: 18 }}>
              {DRAWER_PARTY.map((member) => (
                <div
                  key={member.name}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '78px 1fr',
                    gap: 14,
                    alignItems: 'center',
                  }}
                >
                  <Avatar size="md">
                    <AvatarImage src={member.avatar} alt={member.name} />
                    <AvatarFallback>{member.fallback}</AvatarFallback>
                  </Avatar>
                  <div style={{ display: 'grid', gap: 3 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'baseline',
                      }}
                    >
                      <span>{member.name}</span>
                      <span>
                        <span className="mako-label" style={{ marginRight: 6 }}>
                          LV
                        </span>
                        <span className="mako-num">{member.lv}</span>
                      </span>
                    </div>
                    <Gauge
                      variant="hp"
                      label="HP"
                      value={member.hp}
                      max={member.maxHp}
                    />
                    <Gauge
                      variant="mp"
                      label="MP"
                      value={member.mp}
                      max={member.maxMp}
                    />
                    <Gauge
                      variant="limit"
                      label="リミット"
                      value={member.limit}
                      max={100}
                      showValues={false}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 'auto', paddingTop: 6 }}>
              <DrawerClose>とじる</DrawerClose>
            </div>
          </Window>
        </DrawerContent>
      </Drawer>

      <Drawer side="bottom">
        <DrawerTrigger>バトルHUD</DrawerTrigger>
        <DrawerContent frameless>
          <div
            style={{
              width: '100%',
              maxWidth: 820,
              margin: '0 auto 14px',
              display: 'grid',
              gap: 8,
            }}
          >
            <Window
              compact
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <DrawerTitle style={{ color: 'var(--mako-ink)' }}>
                {battleAction}
              </DrawerTitle>
              <DrawerClose>もどる</DrawerClose>
            </Window>

            <div
              style={{
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: '290px 1fr',
                gap: 0,
                alignItems: 'stretch',
              }}
            >
              {/* Left panel: NAME */}
              <Window
                compact
                style={{
                  display: 'grid',
                  alignContent: 'start',
                  gap: 6,
                  padding: '8px 14px 12px',
                }}
              >
                <div style={HUD_COL_HEADER}>なまえ</div>
                <div style={{ display: 'grid', gap: 10, paddingTop: 4 }}>
                  {BATTLE_HUD_PARTY.map((m) => (
                    <div key={m.name} style={{ lineHeight: 0.95 }}>
                      {m.name}
                    </div>
                  ))}
                </div>
              </Window>

              {/* Floating overlapping Command menu */}
              <Window
                compact
                style={{
                  position: 'absolute',
                  left: 146,
                  top: 6,
                  zIndex: 5,
                  minWidth: 138,
                  padding: '6px 14px 8px 18px',
                }}
              >
                <Command
                  aria-label="バトルコマンド"
                  defaultValue="リミット"
                  onValueChange={(cmd) => {
                    if (cmd) setBattleAction(`クラウドは${cmd}をえらんだ!`)
                  }}
                >
                  <CommandItem value="リミット">
                    <span className="mako-limit-text" aria-label="リミット">
                      <span>リ</span>
                      <span>ミ</span>
                      <span>ッ</span>
                      <span>ト</span>
                    </span>
                  </CommandItem>
                  <CommandItem value="まほう">まほう</CommandItem>
                  <CommandItem value="しょうかん">しょうかん</CommandItem>
                  <CommandItem value="アイテム">アイテム</CommandItem>
                </Command>
              </Window>

              {/* Right panel: HP / MP / LIMIT / TIME */}
              <Window
                compact
                style={{
                  display: 'grid',
                  alignContent: 'start',
                  gap: 6,
                  padding: '8px 16px 12px',
                }}
              >
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '152px 68px 1fr 1fr',
                    gap: 12,
                    alignItems: 'end',
                  }}
                >
                  <span style={HUD_COL_HEADER}>HP</span>
                  <span style={HUD_COL_HEADER}>MP</span>
                  <span style={HUD_COL_HEADER}>リミット</span>
                  <span style={HUD_COL_HEADER}>タイム</span>
                </div>

                <div style={{ display: 'grid', gap: 8, paddingTop: 2 }}>
                  {BATTLE_HUD_PARTY.map((m) => (
                    <div
                      key={m.name}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '152px 68px 1fr 1fr',
                        gap: 12,
                        alignItems: 'center',
                      }}
                    >
                      <Gauge
                        variant="hp"
                        aria-label={`${m.name} HP`}
                        value={m.hp}
                        max={m.maxHp}
                        valueText={`${m.hp}/${m.maxHp}`}
                      />
                      <Gauge
                        variant="mp"
                        aria-label={`${m.name} MP`}
                        value={m.mp}
                        max={m.maxMp}
                        valueText={String(m.mp)}
                      />
                      <Gauge
                        variant="limit"
                        aria-label={`${m.name} リミット`}
                        value={m.limit}
                        max={100}
                        showValues={false}
                      />
                      <Gauge
                        variant="atb"
                        aria-label={`${m.name} タイム`}
                        value={m.atb}
                        max={100}
                        showValues={false}
                      />
                    </div>
                  ))}
                </div>
              </Window>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

function HoverCardDemo() {
  return (
    <Window compact>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span className="mako-muted">ぶき:</span>
        <HoverCard>
          <HoverCardTrigger
            href="#buster-sword"
            onClick={(e) => e.preventDefault()}
          >
            バスターソード
          </HoverCardTrigger>
          <HoverCardContent>
            <div style={{ display: 'grid', gap: 4 }}>
              <div style={{ color: 'var(--mako-label)' }}>バスターソード</div>
              <div>こうげき +18・めいちゅう +96%</div>
              <div className="mako-muted">マテリアスロット: 2つ(リンクあり)</div>
              <div className="mako-muted">せいちょう: ふつう</div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    </Window>
  )
}

function InputOTPDemo() {
  const [code, setCode] = React.useState('777')
  const [status, setStatus] = React.useState('神羅コードを6けた入力してください')
  return (
    <div style={{ display: 'grid', gap: 12, placeItems: 'center' }}>
      <Window>
        <div style={{ display: 'grid', gap: 10 }}>
          <span className="mako-field-label">リアクター解除コード</span>
          <InputOTP
            maxLength={6}
            pattern="digits"
            value={code}
            onValueChange={(next) => {
              setCode(next)
              if (next.length < 6) setStatus(`入力中: ${next || '-'}`)
            }}
            onComplete={(done) => setStatus(`解除に成功しました: ${done}`)}
            aria-label="リアクター解除コード"
          >
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </div>
      </Window>
      <span className="mako-muted">{status}</span>
    </div>
  )
}

function MenubarDemo() {
  const [last, setLast] = React.useState('メニューコマンドをえらんでください')
  return (
    <div style={{ display: 'grid', gap: 12, placeItems: 'center' }}>
      <Menubar aria-label="メインコマンド">
        <MenubarMenu onAction={(val) => setLast(`アイテム -> ${val}`)}>
          <MenubarTrigger>アイテム</MenubarTrigger>
          <MenubarContent>
            <MenubarItem value="つかう">つかう</MenubarItem>
            <MenubarItem value="ならびかえ">ならびかえ</MenubarItem>
            <MenubarSeparator />
            <MenubarItem value="たいせつなもの">たいせつなもの</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu onAction={(val) => setLast(`まほう -> ${val}`)}>
          <MenubarTrigger>まほう</MenubarTrigger>
          <MenubarContent>
            <MenubarItem value="ケアル">ケアル</MenubarItem>
            <MenubarItem value="ファイア">ファイア</MenubarItem>
            <MenubarItem value="ブリザド">ブリザド</MenubarItem>
            <MenubarItem value="サンダー">サンダー</MenubarItem>
          </MenubarContent>
        </MenubarMenu>

        <MenubarMenu onAction={(val) => setLast(`そうび -> ${val}`)}>
          <MenubarTrigger>そうび</MenubarTrigger>
          <MenubarContent>
            <MenubarItem value="ぶき">ぶき</MenubarItem>
            <MenubarItem value="ぼうぐ">ぼうぐ</MenubarItem>
            <MenubarItem value="アクセサリ">アクセサリ</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <span className="mako-muted">{last}</span>
    </div>
  )
}

function PaginationDemo() {
  const [page, setPage] = React.useState(1)
  return (
    <div style={{ display: 'grid', gap: 12, placeItems: 'center' }}>
      <Pagination pageCount={10} page={page} onPageChange={setPage} />
      <span className="mako-muted">{page} / 10 ページ</span>
    </div>
  )
}

function SkeletonDemo() {
  return (
    <Window style={{ width: '100%', maxWidth: 440 }}>
      <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <Skeleton width={94} height={104} />
        <div style={{ flex: 1, display: 'grid', gap: 10 }}>
          <Skeleton width="55%" height={22} />
          <Skeleton width="85%" height={18} />
          <Skeleton width="100%" height={14} />
          <Skeleton width="72%" height={14} />
        </div>
      </div>
    </Window>
  )
}

function SpinnerDemo() {
  return (
    <div style={{ display: 'grid', gap: 14, placeItems: 'center' }}>
      <Window compact>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Spinner label="セーブデータをよみこみ中" />
          <span>セーブデータをよみこんでいます...</span>
        </div>
      </Window>
      <Button disabled>
        <Spinner label="セーブ中" />
        <span style={{ marginLeft: 10 }}>セーブしています...</span>
      </Button>
    </div>
  )
}

export const BATCH3_DOCS: DocEntry[] = [
  {
    id: 'collapsible',
    name: 'Collapsible',
    category: 'components',
    description:
      '開閉できる1つのセクションです (@ui-sdk/react/collapsible)。FF7 風のドットの三角形が付きます。',
    Preview: CollapsibleDemo,
    code: `import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from '@bruceblay/materia-ui'

<Collapsible defaultOpen>
  <CollapsibleTrigger>そうびのしょうさい</CollapsibleTrigger>
  <CollapsibleContent>
    ぶき・バスターソード (こうげき +18)
  </CollapsibleContent>
</Collapsible>`,
  },
  {
    id: 'combobox',
    name: 'Combobox',
    category: 'components',
    description:
      '検索できるオートコンプリート選択です (@ui-sdk/react/combobox)。ネームエントリー風の入力欄と、浮かぶ FF7 風コマンドポップアップを組み合わせています。',
    Preview: ComboboxDemo,
    code: `import {
  Combobox,
  ComboboxLabel,
  ComboboxInput,
  ComboboxContent,
  ComboboxItem,
} from '@bruceblay/materia-ui'

<Combobox defaultValue="ファイア">
  <ComboboxLabel>マテリアをそうび</ComboboxLabel>
  <ComboboxInput placeholder="マテリアをさがす..." />
  <ComboboxContent>
    <ComboboxItem value="ファイア">ファイア</ComboboxItem>
    <ComboboxItem value="ブリザド">ブリザド</ComboboxItem>
    <ComboboxItem value="サンダー">サンダー</ComboboxItem>
  </ComboboxContent>
</Combobox>`,
  },
  {
    id: 'context-menu',
    name: 'Context Menu',
    category: 'components',
    description:
      '右クリックで開くコマンドポップアップです (@ui-sdk/react/menu)。ドットの手のカーソルがまたがって表示され、キーボードでも操作できます。',
    Preview: ContextMenuDemo,
    code: `import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
} from '@bruceblay/materia-ui'

<ContextMenu onAction={console.log}>
  <ContextMenuTrigger>右クリックしてね</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem value="そうび">そうび</ContextMenuItem>
    <ContextMenuItem value="ならびかえ">ならびかえ</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem value="はずす">はずす</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`,
  },
  {
    id: 'drawer',
    name: 'Drawer',
    category: 'components',
    description:
      '画面の端からスライドして現れる、FF7 風の立体ウィンドウです (@ui-sdk/react/drawer)。右・左・上・下のどの辺にも置けます。',
    Preview: DrawerDemo,
    code: `import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from '@bruceblay/materia-ui'

<Drawer side="right">
  <DrawerTrigger>パーティステータス</DrawerTrigger>
  <DrawerContent>
    <DrawerTitle>いまのパーティ</DrawerTitle>
    <DrawerDescription>クラウド・LV 36・HP 1756/1756</DrawerDescription>
    <DrawerClose>とじる</DrawerClose>
  </DrawerContent>
</Drawer>`,
  },
  {
    id: 'hover-card',
    name: 'Hover Card',
    category: 'components',
    description:
      'リンクにマウスを乗せたりフォーカスしたりすると、重なって開く FF7 風の確認ウィンドウです (@ui-sdk/react/hover-card)。',
    Preview: HoverCardDemo,
    code: `import {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from '@bruceblay/materia-ui'

<HoverCard>
  <HoverCardTrigger href="#buster-sword">バスターソード</HoverCardTrigger>
  <HoverCardContent>
    こうげき +18・マテリアスロット: 2つ(リンクあり)
  </HoverCardContent>
</HoverCard>`,
  },
  {
    id: 'input-otp',
    name: 'Input OTP',
    category: 'components',
    description:
      '区切られた確認コード入力です (@ui-sdk/react/otp-input)。FF7 のネームエントリーの薄紫の文字下線をイメージしています。',
    Preview: InputOTPDemo,
    code: `import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from '@bruceblay/materia-ui'

<InputOTP maxLength={6} pattern="digits" aria-label="コード">
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>`,
  },
  {
    id: 'menubar',
    name: 'Menubar',
    category: 'components',
    description:
      '画面上部に横に並ぶコマンドバーです (@ui-sdk/react/menubar)。キーボードでつながったドロップダウンメニューと、FF7 風の手のカーソルが付きます。',
    Preview: MenubarDemo,
    code: `import {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
} from '@bruceblay/materia-ui'

<Menubar>
  <MenubarMenu onAction={console.log}>
    <MenubarTrigger>アイテム</MenubarTrigger>
    <MenubarContent>
      <MenubarItem value="つかう">つかう</MenubarItem>
      <MenubarSeparator />
      <MenubarItem value="たいせつなもの">たいせつなもの</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`,
  },
  {
    id: 'pagination',
    name: 'Pagination',
    category: 'components',
    description:
      'ページ移動の部品です (@ui-sdk/react/pagination)。くっきりしたドットの前へ・次へ矢印、省略記号による折りたたみ、現在のページを示すシアンの下線が付きます。',
    Preview: PaginationDemo,
    code: `import { Pagination } from '@bruceblay/materia-ui'

<Pagination pageCount={10} defaultPage={1} onPageChange={console.log} />`,
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    category: 'components',
    description:
      'へこんだ濃紺の PSX 風の読み込み用プレースホルダーです。うっすら走査線が入り、魔晄色の光がコマ送りで流れます。',
    Preview: SkeletonDemo,
    code: `import { Skeleton, Window } from '@bruceblay/materia-ui'

<Window>
  <Skeleton width={94} height={104} />
  <Skeleton width="60%" height={22} />
</Window>`,
  },
  {
    id: 'spinner',
    name: 'Spinner',
    category: 'components',
    description:
      '3つのマテリアの玉がコマ送りで回る読み込み表示です。処理待ちやセーブ中を、アクセシブルな status ロール付きで伝えます。',
    Preview: SpinnerDemo,
    code: `import { Spinner } from '@bruceblay/materia-ui'

<Spinner label="セーブデータをよみこみ中" />`,
  },
]
