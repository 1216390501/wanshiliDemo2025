package com.chenmasoft.kingdeetofeishu.dao.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * @ClassName CheckEntry2
 * @Author ：zsj
 * @Date ：25/10/2023 2:35 pm
 * @Description：
 */
@Data
@NoArgsConstructor
public class CheckEntry2 {
    private String meter;
    private String seq;
    private String barCode;
    private String note;


    private String actualValue_th;
    private String pcsNum_th;
    private String textValue_th;
    private String doorWidthAll1_th;
    private String doorWidthAll2_th;
    private String doorWidthAll3_th;
    private String doorWidthAvailable1_th;
    private String doorWidthAvailable2_th;
    private String doorWidthAvailable3_th;
    private String remark_th;
    private String isPass_th;
    private String isAndExample_th;
    private String andExample_th;
    private String isJNBZC_th;
    @JsonProperty("JNBZC_th")
    private String JNBZC_th;
    private String isJNTWC_th;
    @JsonProperty("JNTWC_th")
    private String JNTWC_th;
    @JsonProperty("FentryId")
    private String FentryId;
    @JsonProperty("FFinishQty")
    private String FFinishQty;
    @JsonProperty("FAuxPropId")
    private String FAuxPropId;
}