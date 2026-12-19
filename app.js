        const heading = React.createElement(
            "div",
            { id: "parents" },
            [
                React.createElement("div", {}, [
                    React.createElement("h1", {}, "hello jeevan from div 1"),
                    React.createElement("h1", {}, "hello jeevan from div 1")
                ]),

                React.createElement("div", {}, [
                    React.createElement("h1", {}, "hello jeevan from div 2"),
                    React.createElement("h2", {}, "hello jeevan from div 2")
                ])
            ]
        );

        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(heading);