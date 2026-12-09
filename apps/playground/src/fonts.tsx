import * as React from 'react'
import { createRoot } from 'react-dom/client'
import '@bruceblay/materia-ui/styles.css'
import { Window, Command, CommandItem } from '@bruceblay/materia-ui'

function Demo() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, padding: 24, width: 640 }}>
      <Window>
        <Command aria-label="コマンド">
          <CommandItem value="fight">たたかう</CommandItem>
          <CommandItem value="magic">まほう</CommandItem>
          <CommandItem value="item">アイテム</CommandItem>
          <CommandItem value="run">にげる</CommandItem>
        </Command>
      </Window>
      <Window>
        <p id="body" style={{ margin: 0 }}>クラウドは ミッドガルの 魔晄炉を 爆破した</p>
      </Window>
      <Window>
        <p id="stat" style={{ margin: 0 }}>HP 9999/9999 MP 999 LV 99 / 攻撃力 防御力</p>
      </Window>
      <Window>
        <p id="joyo" style={{ margin: 0 }}>ポーションを つかった。HPが 500 かいふくした</p>
      </Window>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Demo />)
