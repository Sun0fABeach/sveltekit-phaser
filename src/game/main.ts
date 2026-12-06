import Phaser from 'phaser'
export type { Game } from 'phaser'
import BootScene from '#game/scenes/boot.ts'
import PlayScene from '#game/scenes/play.ts'

function launch(containerId: string) {
	return new Phaser.Game({
		type: Phaser.AUTO,
		width: 800,
		height: 600,
		parent: containerId,
		physics: {
			default: 'arcade',
			arcade: {
				gravity: { x: 0, y: 300 },
				debug: false
			}
		},
		scene: [BootScene, PlayScene]
	})
}

export default launch
export { launch }
