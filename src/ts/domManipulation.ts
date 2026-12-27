import NumberList from "./numberList.ts"

interface Elements {
	bingoNumber: HTMLParagraphElement
	startButton: HTMLButtonElement
	historyDisplay: HTMLOListElement
	drum: HTMLAudioElement
	cymbals: HTMLAudioElement
	resetDialog: HTMLDialogElement
}

export default class DomManipulation {
	#isStarted = false
	readonly #numbers = new NumberList()
	readonly #elements: Elements
	readonly #historyClassName: string
	readonly #rouletteInterval: number

	constructor(elements: Elements, historyClassName: string, rouletteInterval: number) {
		this.#elements = elements
		this.#historyClassName = historyClassName
		this.#rouletteInterval = rouletteInterval

		elements.resetDialog.addEventListener("close", () => {
			if (elements.resetDialog.returnValue === "ok") this.#reset()
		})

		const {remainList, historyList} = this.#numbers
		if (remainList.length === 0 && historyList.length === 0) this.#numbers.resetLists()
		for (const n of historyList) this.#addHistory(n)
	}

	#zeroPad = (n: number): string => String(n).padStart(2, "0")

	#addHistory(n: number): void {
		const item = document.createElement("li")
		item.className = this.#historyClassName
		item.textContent = this.#zeroPad(n)
		this.#elements.historyDisplay.append(item)
	}

	#setStarted(isStarted: boolean): void {
		this.#isStarted = isStarted
		this.#elements.startButton.textContent = isStarted ? "STOP" : "START"
		this.#elements.startButton.ariaPressed = String(isStarted)
	}

	#play(audio: HTMLAudioElement): void {
		audio.currentTime = 0
		audio.play().catch(console.error)
	}

	#reset(): void {
		const {bingoNumber, startButton, historyDisplay, drum} = this.#elements
		this.#numbers.resetLists()
		this.#setStarted(false)
		historyDisplay.replaceChildren()
		drum.pause()
		bingoNumber.textContent = this.#zeroPad(0)
		startButton.focus()
	}

	#pickNumber(): {index: number; number: number; remains: number[]} {
		const remains = this.#numbers.remainList
		const index = this.#numbers.generateRandomNumber(remains.length)
		const number = remains[index]
		if (number === undefined) throw new Error("No numbers remain!")
		return {index, number, remains}
	}

	#chooseNumber(): void {
		const {bingoNumber, drum, cymbals} = this.#elements
		this.#setStarted(false)
		drum.pause()

		const {index, number, remains} = this.#pickNumber()
		this.#numbers.remainList = remains.toSpliced(index, 1)
		this.#numbers.historyList = [...this.#numbers.historyList, number]
		bingoNumber.textContent = this.#zeroPad(number)
		this.#addHistory(number)
		this.#play(cymbals)
	}

	async rouletteButtonAction(): Promise<void> {
		if (this.#isStarted) return this.#chooseNumber()

		const {bingoNumber, drum, cymbals} = this.#elements
		this.#setStarted(true)
		cymbals.pause()
		this.#play(drum)

		while (this.#isStarted && drum.currentTime < drum.duration) {
			bingoNumber.textContent = this.#zeroPad(this.#pickNumber().number)
			await new Promise(resolve => setTimeout(resolve, this.#rouletteInterval))
		}
		if (this.#isStarted) this.#chooseNumber()
	}
}
