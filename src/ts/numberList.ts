export default class NumberList {
	readonly #remainListKey = "remainNumberList"
	readonly #historyListKey = "historyNumberList"
	readonly #minBingoNumber = 1
	readonly #maxBingoNumber = 75

	get remainList(): number[] {
		return this.#load(this.#remainListKey)
	}

	set remainList(list: number[]) {
		this.#save(this.#remainListKey, list)
	}

	get historyList(): number[] {
		return this.#load(this.#historyListKey)
	}

	set historyList(list: number[]) {
		this.#save(this.#historyListKey, list)
	}

	#isBingoNumber = (v: unknown): v is number => typeof v === "number" && v >= this.#minBingoNumber && v <= this.#maxBingoNumber

	#load(key: string): number[] {
		const list: unknown = JSON.parse(localStorage.getItem(key) ?? "null")
		if (!Array.isArray(list)) return []
		if (!list.every(this.#isBingoNumber)) throw new Error("The array contains invalid Bingo numbers in the localStorage!")
		return list
	}

	#save = (key: string, list: number[]): void => localStorage.setItem(key, JSON.stringify(list))

	generateRandomNumber = (n: number): number => {
		// n の倍数に収まらない値は引き直し、余りの偏りを防ぐ
		const limit = 2 ** 32 - (2 ** 32 % n)
		let random: number
		do {
			;[random = 0] = crypto.getRandomValues(new Uint32Array(1))
		} while (random >= limit)
		return random % n
	}

	resetLists(): void {
		this.historyList = []
		this.remainList = Array.from({length: this.#maxBingoNumber - this.#minBingoNumber + 1}, (_, i) => i + this.#minBingoNumber)
	}
}
