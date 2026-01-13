
export default class Popover {
    constructor() {
        this.butEl = document.querySelector('.btn');
        this.popoverArray = [
            ["1", "Я помню чудное мгновенье: передо мной явилась ты"],
            ["2","Шли годы. Бурь порыв мятежный рассеял прежние мечты."],
            ["3","В глуши, во мраке заточенья тянулись тихо дни мои."],
            ["4","Душе настало пробужденье: и вот опять явилась ты"],
            ["5","И сердце бьётся в упоенье, и для него воскресли вновь: и жизнь, и слёзы, и любовь."]
        ];
        this.num = 0;
        this.showPopover = this.showPopover.bind(this);
        this.butEl.addEventListener('click', this.showPopover);
    }
    showPopover() {
        let ElRemove = document.querySelector('.container');
        if (ElRemove) {
            ElRemove.remove();
        }
        let containerEl = document.createElement('div');
        containerEl.classList.add('container');
        let hEl = document.createElement('h5');
        hEl.classList.add('name');
        let popoverEl = document.createElement('div');
        popoverEl.classList.add('popover');
        popoverEl.textContent = this.popoverArray[this.num][1];
        hEl.textContent = this.popoverArray[this.num][0];
        containerEl.append(hEl,popoverEl);
       
        let  rect = this.butEl.getBoundingClientRect();
        containerEl.style.bottom = rect.top;
        containerEl.style.left = rect.left;
        console.log("Кнопка", rect.top, rect.left, rect.bottom);
        // document.body.append(containerEl);
        this.butEl.insertAdjacentElement('beforebegin',containerEl);
        let  rect2 = containerEl.getBoundingClientRect();
        console.log("Подсказка", rect2.top, rect2.left, rect2.bottom);
        if (this.num < 4) {
            this.num ++
        } else {
            this.num = 0;
        }
    }
}