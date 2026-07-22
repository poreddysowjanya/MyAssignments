//Create and call JavaScript functions: `launchBrowser` with `if-else` for browser launch messages

function lauchBrowser()
{
    let browserName
    browserName='safari'
{
    if(browserName=='chrome')
    {
        console.log("Open Chrome Browser")
    }
        else
        console.log("Not Chrome Browser")
 }
}
lauchBrowser()

//Create and call JavaScript functions: `runTests` with `switch` for test type messages.

function runTests()
{
    let testType='smoke'
    {
    switch (testType) {
            case 'smoke':
                console.log("Smoke Testcases")    
                break;
            case 'sanity':
                console.log("Sanity Testcases")
                break;
            case 'regression':
                console.log("Regression Testcases")     
                break;
            default:
                console.log("Smoke Testcases")    
                break;
}
    }

}
runTests()
