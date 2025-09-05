Login()
{
	
	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");

	lr_start_transaction("01_02_PrinterLogic_Login");
	
	web_reg_find("Search=All",
		"Text=<result code=\"1\">",
		LAST);

	web_submit_data("verify_login.php", //in the body there is the phpsession
		"Action=https://{ENV}/admin/query/verify_login.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t4.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=user", "Value={pUserName}", ENDITEM,
		"Name=password", "Value={pPassword}", ENDITEM, 
		"Name=credential_enc", "Value=true", ENDITEM, 
		LAST);

	web_reg_find("Text=PrinterLogic", 
		LAST);

	web_revert_auto_header("accept-language");

	web_reg_save_param("pCsrfToken",
		"LB=csrf-token\" content=\"",
		"RB=\">",
		LAST);

	web_url("admin_2", //<meta name="csrf-token" content="veUEcVrK9CEUkK0Aun6g2r4xQbFxxR7W346ODtWQ">\n
		"URL=https://{ENV}/admin/", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t5.inf", 
		"Mode=HTML", 
		LAST);

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");

	web_url("start-session_2", 
		"URL=https://{ENV}/admin/start-session", 
		"TargetFrame=", 
		"Resource=0", 
		"RecContentType=application/json", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t6.inf", 
		"Mode=HTML", 
		LAST);

	web_submit_data("browse_complete.php_2", 
		"Action=https://{ENV}/lib/common/browse_complete.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t7.inf", 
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

	web_reg_find("Search=All",
		"Text=My&#32;Company",
		LAST);
	
	web_reg_save_param_json(
	    "ParamName=pAllIds",
	    "QueryString=$..id[*]",
	    "SelectAll=Yes",
	    LAST);
	
	web_reg_save_param_json(
	    "ParamName=pAllNames",
	    "QueryString=$..t[*]",
	    "SelectAll=Yes",
	    LAST);
	
	web_reg_save_param_json(
	    "ParamName=pAllTypes",
	    "QueryString=$..r[*]",
	    "SelectAll=Yes",
	    LAST);

	web_submit_data("browse_complete.php_3", 
		"Action=https://{ENV}/lib/common/browse_complete.php?", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t8.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=autoselectdefault", "Value=false", ENDITEM, 
		"Name=child_id", "Value=0", ENDITEM, 
		"Name=filter_name", "Value=admin_console_navigation", ENDITEM, 
		"Name=formatter_name", "Value=json", ENDITEM, 
		"Name=open_root", "Value=1", ENDITEM, 
		"Name=display_non_folders", "Value=1", ENDITEM, 
		LAST);

	count = atoi(lr_eval_string("{pAllIds_count}"));
	
	lr_output_message("Total IDs captured: %d", count);
	
	for (i = 1; i <= count; i++) {
	    lr_output_message("pAllIds[%d] = %s", i, lr_paramarr_idx("pAllIds", i));
	}

	lr_save_string(lr_paramarr_idx("pAllIds", 1), "CurrentID");
	lr_save_string(lr_paramarr_idx("pAllTypes", 1), "CurrentType");
	
	web_add_auto_header("x-csrf-token",
		"{pCsrfToken}");
	
	web_reg_find("Search=All",
		"Text=<result code=\"1\"><desc>Successful</desc>",
		LAST);

	web_submit_data("role.php", 
		"Action=https://{ENV}/admin/query/role.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/xml", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t9.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=action", "Value=get_admin_tree_node_options", ENDITEM, 
		"Name=nodeId", "Value={CurrentID}", ENDITEM, 
		"Name=nodeType", "Value={CurrentType}", ENDITEM, 
		LAST);

	web_revert_auto_header("accept-language");

	web_add_auto_header("accept-language", 
		"en-US,en;q=0.9");

	web_reg_find("Search=All",
		"Text=value=\"My&#32;Company\"/>",
		LAST);

	web_submit_data("management_mainpane.php", 
		"Action=https://{ENV}/admin/generators/management_mainpane.php", 
		"Method=POST", 
		"TargetFrame=", 
		"RecContentType=text/html", 
		"Referer=https://{ENV}/admin/", 
		"Snapshot=t10.inf", 
		"Mode=HTML", 
		ITEMDATA, 
		"Name=time_offset", "Value=-5", ENDITEM, 
		"Name=nodeid", "Value={CurrentID}", ENDITEM, 
		LAST);

	lr_end_transaction("01_02_PrinterLogic_Login", LR_AUTO);

	return 0;
}