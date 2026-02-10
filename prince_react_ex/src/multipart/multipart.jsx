import React, { Component } from "react";
class MultiPart extends Component {
    constructor(props) {
        super(props);
        this.state = {
            t1: "",
            t2: "",
            t3: "",
            t4: "",
            t5: "",
            t6: "",
            t7: "",
            t8: "",
            t9: "",
            index: 0,
        };
    }
    onclicknext = () => {
        this.setState((prevState) => ({
            index: prevState.index + 1,
        }));
    };
    onclickprevious = () => {
        this.setState((prevState) => ({
            index: prevState.index - 1,
        }));
    };
    render() {
        const { t1, t2, t3, t4, t5, t6, t7, t8, t9, index } = this.state;
        return (
            <div>
                <div style={{ display: index === 0 ? "" : "none" }}>
                    <h1>Part1</h1>
                    <input
                        type="text"
                        value={t1}
                        placeholder="First Name"
                        onChange={(e) => this.setState({ t1: e.target.value })}
                    />
                    <br />
                    <input
                        type="text"
                        value={t2}
                        placeholder="Last Name"
                        onChange={(e) => this.setState({ t2: e.target.value })}
                    />
                    <br />
                    <input
                        type="text"
                        value={t3}
                        placeholder="Mobile Number"
                        onChange={(e) => this.setState({ t3: e.target.value })}
                    />
                    <br />
                </div>
                <div style={{ display: index === 1 ? "" : "none" }}>
                    <h1>Part2</h1>
                    <input
                        type="radio"
                        name="gender"
                        value="male"
                        checked={t4 === "male"}
                        onChange={(e) => this.setState({ t4: e.target.value })}
                    /> Male
                    <input
                        type="radio"
                        name="gender"
                        value="female"
                        checked={t4 === "female"}
                        onChange={(e) => this.setState({ t4: e.target.value })}
                    /> Female
                    <input
                        type="radio"
                        name="gender"
                        value="other"
                        checked={t4 === "other"}
                        onChange={(e) => this.setState({ t4: e.target.value })}
                    /> Other
                    <br />
                    <select
                        name="dropdown1"
                        value={t5}
                        onChange={(e) => this.setState({ t5: e.target.value })}
                    >
                        <option value="">Select City</option>
                        <option value="Mumbai">Mumbai</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Bangalore">Bangalore</option>
                        <option value="Chennai">Chennai</option>
                    </select>
                    <br />
                    <input
                        type="checkbox"
                        value="CSE"
                        checked={t6.includes("CSE")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                this.setState({ t6: [...t6, e.target.value] });
                            } else {
                                this.setState({ t6: t6.filter(item => item !== e.target.value) });
                            }
                        }}
                    /> CSE
                    <input
                        type="checkbox"
                        value="IT"
                        checked={t6.includes("IT")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                this.setState({ t6: [...t6, e.target.value] });
                            } else {
                                this.setState({ t6: t6.filter(item => item !== e.target.value) });
                            }
                        }}
                    /> IT
                    <input
                        type="checkbox"
                        value="ECE"
                        checked={t6.includes("ECE")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                this.setState({ t6: [...t6, e.target.value] });
                            } else {
                                this.setState({ t6: t6.filter(item => item !== e.target.value) });
                            }
                        }}
                    /> ECE
                    <input
                        type="checkbox"
                        value="MECH"
                        checked={t6.includes("MECH")}
                        onChange={(e) => {
                            if (e.target.checked) {
                                this.setState({ t6: [...t6, e.target.value] });
                            } else {
                                this.setState({ t6: t6.filter(item => item !== e.target.value) });
                            }
                        }}
                    /> MECH
                    <br />
                </div>
                <div style={{ display: index === 2 ? "" : "none" }}>
                    <h1>Part3</h1>
                    <input
                        type="text"
                        value={t7}
                        placeholder="First Name"
                        onChange={(e) => this.setState({ t7: e.target.value })}
                    />
                    <br />
                    <input
                        type="text"
                        value={t8}
                        placeholder="Last Name"
                        onChange={(e) => this.setState({ t8: e.target.value })}
                    />
                    <br />
                    <input
                        type="text"
                        value={t9}
                        placeholder="Mobile Number"
                        onChange={(e) => this.setState({ t9: e.target.value })}
                    />
                    <br />
                </div>
                <div>
                    <button disabled={index === 2} onClick={this.onclicknext}>
                        Next
                    </button>
                    <button disabled={index === 0} onClick={this.onclickprevious}>
                        Previous
                    </button>
                </div>
                <div>
                    <div>{t1}</div>
                    <div>{t2}</div>
                    <div>{t3}</div>
                </div>
                <div>
                    <div>{t4}</div>
                    <div>{t5}</div>
                    <div>{t6.join(", ")}</div>
                </div>
                <div>
                    <div>{t7}</div>
                    <div>{t8}</div>
                    <div>{t9}</div>
                </div>
            </div>
        );
    }
}
export default MultiPart;
