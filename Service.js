
//Init variables.
var count = 0;
var diff = 1;

//Called when service is started.
function OnStart()
{
    // Android 13+ uchun notification permission
    if (app.GetOSVersion() >= 33) {
        app.GetPermission("POST_NOTIFICATIONS", function(granted) {
            if (granted) {
                app.Debug("Notification permission granted");
            }
        });
        
        app.ShowPopup("NOTIFY Ruxsatda")
    } else 
        app.ShowPopup("RUXSATSIZ")
    
    // Service ni foreground qilish (ilova yopilsa ham ishlaydi)
    app.SetInForeground("My Service", "Service is running...");
    
    // app.ShowPopup("Hello from Service!");

    //Start a timer to do some regular work.
    setInterval(DoWork, 1000);
}

//Called when we get a message from main app.
function OnMessage(msg)
{
    app.Debug(msg);

    //Handle commands from main App.
    if(msg == "change") diff = (diff > 0 ? -1 : 1);
}

//This is where we do some regular background task
function DoWork()
{
    count += diff;
    app.SendMessage(count);
    
    // Service ni active holda saqlash
    app.SetInForeground("My Service", "Count: " + count);
}

//Called when service is stopped
function OnStop()
{
    app.SetInBackground();
}
