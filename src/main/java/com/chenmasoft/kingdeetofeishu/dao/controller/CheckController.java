package com.chenmasoft.kingdeetofeishu.dao.controller;



import com.alibaba.druid.util.StringUtils;
import com.alibaba.fastjson.JSONArray;
import com.alibaba.fastjson.JSONObject;
import com.baomidou.mybatisplus.extension.api.ApiController;
import com.chenmasoft.kingdeetofeishu.apiRequst.KingdeeApi;
import com.chenmasoft.kingdeetofeishu.dao.entity.CheckList;
import com.chenmasoft.kingdeetofeishu.dao.entity.CheckList2;
import com.chenmasoft.kingdeetofeishu.service.SaveTokingdee;
import com.chenmasoft.kingdeetofeishu.service.SelectForm;
import com.chenmasoft.kingdeetofeishu.service.SelectForm2;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

/**
 * (Fishuform)表控制层
 *
 * @author makejava
 * @since 2022-07-18 19:03:23
 */
@RestController
@RequestMapping("index/check")
public class CheckController extends ApiController {

    @Autowired
    private KingdeeApi kingdeeApi;
    @Autowired
    private SelectForm selectForm;
    @Autowired
    private SelectForm2 selectForm2;
    @Autowired
    private SaveTokingdee saveTokingdee;


    @GetMapping("barCode")
    public JSONArray selectBarCode(@RequestParam String param) {
        JSONArray jaData = selectForm.selectBar_Code(param);
        return jaData;
    }
    @GetMapping("recev")
    public JSONArray selectRecev(@RequestParam String param) {
        JSONArray jaData = selectForm2.selectBar_Code(param);
        return jaData;
    }
    @GetMapping("gxhb")
    public JSONArray selectGxhb(@RequestParam String param) {
        JSONArray jaData = selectForm2.selectBar_Code2(param);
        return jaData;
    }

    @GetMapping("checker")
    public JSONArray selectChecker(@RequestParam String param) {
        JSONArray jaData = selectForm.selectChecker(param);
        return jaData;
    }

    @GetMapping("checker2")
    public JSONArray selectChecker2(@RequestParam String param) {
        JSONArray jaData = selectForm.selectChecker2(param);
        return jaData;
    }

    @GetMapping("selectCheckList")
    public JSONArray selectCheckList(@RequestParam String param) {
        JSONArray jaData = selectForm.selectCheck_List(param);
        return jaData;
    }
    //金蝶检验单
    @GetMapping("selectBPCheckList")
    public JSONArray selectBPCheckList(@RequestParam String param) {
        JSONArray jaData = selectForm.selectBPCheck_List(param);
        return jaData;
    }
    @GetMapping("selectBPCheckList2")
    public JSONArray selectBPCheckList2(@RequestParam String param) {
        JSONArray jaData = selectForm.selectBPCheck_List2(param);
        return jaData;
    }


    //成品 -金蝶检验单 -查询
    @GetMapping("selectSourceCheckList")
    public JSONArray selectSourceCheckList(@RequestParam String param) {
        JSONArray jaData = selectForm.selectSourceCheck_List(param);
        return jaData;
    }
    //成品 -金蝶检验单 -查询
    @GetMapping("selectSourceCheckList2")
    public JSONArray selectSourceCheckList2(@RequestParam String param) {
        JSONArray jaData = selectForm.selectSourceCheck_List(param);
        return jaData;
    }

    @GetMapping("selectBPCheckListDetails")
    public JSONArray selectBPCheckListDetails(@RequestParam String param) {
        JSONArray jaData = selectForm.selectBPCheck_ListDetails(param);
        return jaData;
    }
    @GetMapping("selectBPCheckListDetails2")
    public JSONArray selectBPCheckListDetails2(@RequestParam String param) {
        JSONArray jaData = selectForm.selectBPCheck_ListDetails2(param);
        return jaData;
    }

    //查询疵点分录
    @GetMapping("selectFDefectDetail")
    public JSONArray selectFDefectDetail(@RequestParam String param) {
        JSONArray jaData = selectForm.selectFDefectDetail(param);
        return jaData;
    }

    @GetMapping("submitCheckList")
    public JSONObject submitCheckList(@RequestParam String param) {
        JSONObject jaData = selectForm.submitBill(param);
        return jaData;
    }

    @GetMapping("auditCheckList")
    public JSONObject auditCheckList(@RequestParam String param) {
        JSONObject jaData = selectForm.auditBill(param);
        return jaData;
    }

    @GetMapping("unAuditCheckList")
    public JSONObject unAuditCheckList(@RequestParam String param) {
        JSONObject jaData = selectForm.unAuditBill(param);
        return jaData;
    }

    @GetMapping("deleteCheckList")
    public JSONObject deleteCheckList(@RequestParam String param) {
        JSONObject jaData = selectForm.deleteBill(param);
        return jaData;
    }





    @PostMapping("checkList")
    public JSONObject saveKDCheckList(@RequestBody CheckList requestData) {
        JSONObject jaData = saveTokingdee.saveCheckList(requestData);
        return jaData;
    }

    @PostMapping("saveList")
    public JSONObject saveKDCheckList(@RequestBody CheckList2 requestData) {
        String tflx = requestData.getTflx();
        JSONObject jaData;
        if (StringUtils.equals("自制", tflx)) {
            jaData = saveTokingdee.saveCheckList3(requestData);

        }else {
            jaData = saveTokingdee.saveCheckList2(requestData);
        }
        return jaData;

    }
    @PostMapping("checkList2")
    public JSONObject SubmitAndAudit(@RequestBody String number) {
        JSONObject jsonObject = saveTokingdee.SubmitAndAudit(number);
        return jsonObject;
    }
    @GetMapping("gxjhdata")
    public JSONArray selectgxjhdata(@RequestParam String param) {
        JSONArray jaData = selectForm2.selectgxjhdata(param);
        return jaData;
    }
    @GetMapping("gxjhdata2")
    public JSONArray selectgxjhdata2(@RequestParam String param) {
        JSONArray jaData = selectForm2.selectgxjhdata2(param);
        return jaData;
    }
    @GetMapping("gxhbdata")
    public JSONArray selectgxhbdata(@RequestParam String param, @RequestParam String barcode) {
        JSONArray jaData = selectForm2.selectgxhbdata(param,barcode);
        return jaData;
    }
    @GetMapping("gxhbdata2")
    public JSONArray selectgxhbdata2(@RequestParam String param, @RequestParam String barcode) {
        JSONArray jaData = selectForm2.selectgxhbdata2(param,barcode);
        return jaData;
    }

//    @GetMapping("loginkingdee")
//    public String loginkingdee(@RequestParam String username, @RequestParam String password) {
////        String jaData = kingdeeApi.loginResult(username, password);
//        return jaData;
//    }
    @GetMapping("checkInfoCheckList")
    public JSONArray checkInfoCheckList(@RequestParam String checknumber) {
        JSONArray jaData = selectForm2.search(checknumber);
        return jaData;
    }

}

