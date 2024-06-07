package com.chenmasoft.kingdeetofeishu.pojo.formPojo;

import com.alibaba.fastjson.annotation.JSONField;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.HashMap;

@NoArgsConstructor
@Data
public class PurReceiveUpdateEntity {
    /**
     * fEntryID
     */
    @JSONField(name = "FEntryID",ordinal = 0)
    private int fEntryID;
    /**
     * fActReceiveQty交货数量
     */
    @JSONField(name = "FActReceiveQty",ordinal = 1)
    private BigDecimal fActReceiveQty;
    /**
     * FReceiveQty合格数量
     */
    @JSONField(name = "FReceiveQty",ordinal = 2)
    private BigDecimal FReceiveQty;
    /**
     * FRefuseQty判退数量
     */
    @JSONField(name = "FRefuseQty",ordinal = 3)
    private BigDecimal FRefuseQty;
    /**
     * FCsnReceiveQty让步接收数量
     */
    @JSONField(name = "FCsnReceiveQty",ordinal = 4)
    private BigDecimal FCsnReceiveQty;
}
