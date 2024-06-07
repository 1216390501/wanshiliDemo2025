package com.chenmasoft.kingdeetofeishu.pojo.formPojo;

import com.alibaba.fastjson.annotation.JSONField;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

/**
 * @ClassName DefectDetail
 * @Author ：zsj
 * @Date ：25/10/2023 9:50 pm
 * @Description：
 */
@NoArgsConstructor
@Data
@AllArgsConstructor
public class DefectDetail {
    /**
     * erp缺陷类型 印花QXLX000001，染色QXLX000002 基础资料
     */
    @JSONField(name = "FDefectTypeId",ordinal = 1)
    private NumberDetail FDefectTypeId;


    /**
     *  缺陷原因 疵点名称
     */
    @JSONField(name = "FDefectReasonId",ordinal = 2)
    private NumberDetail FDefectReasonId;
    /**
     * 疵点位置 疵点位置
     */
    @JSONField(name = "F_cdwz2",ordinal = 3)
    private String F_cdwz2;

    /**
     *疵点米数 米数
     */
    @JSONField(name = "F_CDMS",ordinal = 4)
    private String F_CDMS;


    /**
     *个数
     */
    @JSONField(name = "F_CDGS",ordinal = 5)
    private String F_CDGS;

    /**
     * erp缺陷数量 疵点值
     */
    @JSONField(name = "FDefectQty",ordinal = 6)
    private Long FDefectQty;

    /**
     *疵点总分 总
     */
    @JSONField(name = "F_ZDZF",ordinal = 7)
    private String F_ZDZF;

//    /**
//     * 条形码
//     */
//    @JSONField(name = "barCode",ordinal = 0)
//    private String barCode;

}