"use strict";
function popup_stack() {
    const thankYouDiv = document.createElement('div');
    thankYouDiv.className = "pipyo";
    thankYouDiv.id = 'pipyoID';
    let innerHH = `
        <div class="xbutton"><button id="close_thing" >x</button></div>
        <h1>Tech Stack Used in This Project</h1>
        <small>Here are the tools and technologies that power this application.</small>

        <div class="list_holder">

            <div>
                <h3>Python & Django</h3>
                <p>
                    Python and Django handle all server-side logic, API routing, and backend functionality throughout the project.
                </p>
            </div>

            <div>
                <h3>Pandas</h3>
                <p>
                    Pandas was used to process and clean the dataset, read the Excel (.xlsm) source file, 
                    and prepare structured data to be passed into the rest of the application.
                </p>
            </div>

        </div>
    `;
    thankYouDiv.innerHTML = innerHH;
    document.body.appendChild(thankYouDiv);
    console.log('fuck');
    let close_thing = document.getElementById("close_thing");
    if (close_thing) {
        close_thing.addEventListener('click', function (event) {
            let popup_window = document.getElementById('pipyoID');
            document.body.removeChild(popup_window);
        });
    }
}
;
