import {Component} from 'react'
import './index.css'

class ClickCounter extends Component{
    state={
        count:0
    }
    onIncrement=()=>{
        this.setState(prevState => ({count:prevState.count+1}))
    }
    onDecrement=() => {
        this.setState(prevState => ({count:prevState.count-1}))
    }
    render(){
        const {count} = this.state
        return (
            <div className="counter-container">
                <h1 className="">The Button has been clicked {count} times</h1>
                <p className="">Click the button to increase the count</p>
                <button
                type="button"
                className="click-button"
                onClick={this.onIncrement}
                >
                 Click Me For +
                </button>

                <button
                type="button"
                className="click-button"
                onClick={this.onDecrement}
                >
                 Click Me For -
                </button>
            </div>
        )
    }
}

export default ClickCounter