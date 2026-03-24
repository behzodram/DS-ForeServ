// Our Service.js code as string

function OnStart()
{
    // Create a layout
    lay = app.CreateLayout("linear", "VCenter,FillXY");

    // Create text control to display data from the service
    txt = app.CreateText("", 0.4);
    txt.SetTextSize(22);
    lay.AddChild(txt);

    // Create 'Send Message' button
    btn = app.CreateButton("Send Message to Service", 0.6, 0.1);
    lay.AddChild(btn);
    btn.SetOnTouch(function() { 
        svc.SendMessage("change"); 
    });

    // Create 'Stop Service' button
    btn = app.CreateButton("Stop Service", 0.6, 0.1);
    lay.AddChild(btn);
    btn.SetOnTouch(function() { 
        svc.Stop(); 
        app.ShowPopup("Service Stopped!");
    });

    // Add layout to app
    app.AddLayout(lay);

    // Start/connect to our service
    svc = app.CreateService("this", "this", OnServiceReady);
    svc.SetOnMessage(OnServiceMessage);

    // MUHIM: Service ni auto boot qilish (qurilma qayta ishga tushganda ham)
    app.SetAutoBoot("Service");
    
    // Service ni foreground qilish (ilova yopilsa ham ishlaydi)
    svc.SetInForeground("My Service", "Service active");
}

// Called after our service has started
function OnServiceReady()
{
    app.Debug("Service Ready");
    // app.ShowPopup("Service is now running in background!");
}

// Called when messages comes from our service
function OnServiceMessage(msg)
{
    txt.SetText("Count: " + msg);
}

// Called when app is closed
function OnStop()
{
    app.Debug("App stopped, but service continues...");
}