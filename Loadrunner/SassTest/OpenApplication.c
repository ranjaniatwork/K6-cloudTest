OpenApplication()
{

	web_set_sockets_option("SSL_VERSION", "AUTO");

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");

	web_url("admin", 
		"URL=https://perfeng01.pl-stage3.com/admin/", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=text/html", 
		"Referer=", 
		"Snapshot=t1.inf", 
		"Mode=HTML", 
		LAST);

	web_url("start-session", 
		"URL=https://perfeng01.pl-stage3.com/admin/start-session", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t2.inf", 
		"Mode=HTML", 
		LAST);

	web_submit_data("browse_complete.php", 
		"Action=https://perfeng01.pl-stage3.com/lib/common/browse_complete.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.pl-stage3.com/admin/", 
		"Snapshot=t3.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=autoselectdefault", "Value=false", ENDITEM, 
		"Name=child_id", "Value=0", ENDITEM, 
		"Name=filter_name", "Value=admin_console_folder", ENDITEM, 
		"Name=formatter_name", "Value=json", ENDITEM, 
		"Name=open_root", "Value=1", ENDITEM, 
		"Name=node_id_prefix", "Value=b", ENDITEM, 
		"Name=use_checkboxes", "Value=0", ENDITEM, 
		LAST);

	web_url("login", 
		"URL=https://perfeng01.vac.pl-stage3.com/login?redirect=/print", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=text/html", 
		"Referer=https://perfeng01.pl-stage3.com/", 
		"Snapshot=t4.inf", 
		"Mode=HTML", 
		LAST);

	web_url("importmap.json", 
		"URL=https://perfeng01.vac.pl-stage3.com/vac-ui-stack/importmap.json", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://perfeng01.vac.pl-stage3.com/login?redirect=/print", 
		"Snapshot=t5.inf", 
		"Mode=HTML", 
		LAST);

	web_url("settings", 
		"URL=https://plat-api.app.pl-stage3.com/v1/tenants/perfeng01/settings", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://perfeng01.vac.pl-stage3.com/", 
		"Snapshot=t6.inf", 
		"Mode=HTML", 
		LAST);

	web_custom_request("httpapi", 
		"URL=https://api2.amplitude.com/2/httpapi", 
		"Method=POST", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://perfeng01.vac.pl-stage3.com/", 
		"Snapshot=t7.inf", 
		"Mode=HTML", 
		"EncType=application/json", 
		"Body={\"api_key\":\"f8cc4558e3b96fd76da7dcd0acdc1c6e\",\"events\":[{\"device_id\":\"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e\",\"session_id\":1756828980745,\"time\":1756828980745,\"platform\":\"Web\",\"language\":\"en-US\",\"ip\":\"$remote\",\"insert_id\":\"e40bbe3c-9d5a-4fb7-a8fa-84f4d31d7c02\",\"event_type\":\"session_start\",\"event_id\":0,\"library\":\"amplitude-ts/2.20.1\",\"user_agent\":\"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/"
		"537.36\"},{\"device_id\":\"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e\",\"session_id\":1756828980745,\"time\":1756828980749,\"platform\":\"Web\",\"language\":\"en-US\",\"ip\":\"$remote\",\"insert_id\":\"4559392a-1bce-4a32-a542-9be6d43b5275\",\"event_type\":\"[Amplitude] Page Viewed\",\"event_properties\":{\"referrer\":\"https://perfeng01.pl-stage3.com/\",\"referring_domain\":\"perfeng01.pl-stage3.com\",\"[Amplitude] Page Domain\":\"perfeng01.vac.pl-stage3.com\",\"[Amplitude] Page Location\":\"https://"
		"perfeng01.vac.pl-stage3.com/login?redirect=/print\",\"[Amplitude] Page Path\":\"/login\",\"[Amplitude] Page Title\":\"Vasion Automate\",\"[Amplitude] Page URL\":\"https://perfeng01.vac.pl-stage3.com/login\",\"[Amplitude] Page Counter\":1},\"event_id\":1,\"library\":\"amplitude-ts/2.20.1\",\"user_agent\":\"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36\"},{\"device_id\":\"a9b2387e-da9c-4c7d-ab63-df3d3f12db9e\",\"session_id\""
		":1756828980745,\"time\":1756828980749,\"platform\":\"Web\",\"language\":\"en-US\",\"ip\":\"$remote\",\"insert_id\":\"86ef10a5-f7b6-4f6f-9d5b-60c467b5ede4\",\"event_type\":\"Initialized\",\"event_properties\":{\"app\":\"Vai\",\"env\":\"virtual-appliance\",\"instance\":null},\"event_id\":2,\"library\":\"amplitude-ts/2.20.1\",\"user_agent\":\"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36\"}],\"options\":{},\"client_upload_time\":\""
		"2025-09-02T16:03:01.765Z\",\"request_metadata\":{\"sdk\":{\"metrics\":{\"histogram\":{\"remote_config_fetch_time_API_success\":1818}}}}}", 
		LAST);

	return 0;
}