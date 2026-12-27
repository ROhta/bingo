import DomManipulation from "./domManipulation.ts"

const queryAs = <T extends Element>(selector: string, ctor: abstract new (...args: never[]) => T): T => {
	const el = document.querySelector(selector)
	if (el instanceof ctor) return el
	throw new Error(`Check the ID: ${selector}`)
}

const startButton = queryAs("#start-button", HTMLButtonElement)
const doms = new DomManipulation(
	{
		bingoNumber: queryAs("#bingo-number", HTMLParagraphElement),
		startButton,
		historyDisplay: queryAs("#history-display", HTMLOListElement),
		drum: queryAs("#drum", HTMLAudioElement),
		cymbals: queryAs("#cymbals", HTMLAudioElement),
		resetDialog: queryAs("#reset-confirm", HTMLDialogElement),
	},
	"col-2",
	150,
)

startButton.addEventListener("click", () => {
	doms.rouletteButtonAction().catch(console.error)
})
