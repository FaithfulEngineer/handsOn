import React, { useState, useRef, useEffect } from 'react';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


import './App.css';

export default function App() {

    const currentIdRef = useRef(0);
    const getNewId = () => currentIdRef.current++;

    const [formData, setFormData] = useState({
        caseNo: '25-0001',
        wbsNo: 'XXXXXXXXX',
        requestId: '',
        requester: '小林 稜平',
        requesterOffice: '東京支店',
        requesterDept: '営業課',
        subject1: '',
        subject2: '',
        filePath: '',

        details: [{
            id: getNewId(),
            caseNo: '',
            arrivalDate: '',
            itemCode: '',
            itemName: '',
            unit: '',
            quantity: 0
        }]
    });

    const [selectedFile, setSelectedFile] = useState(null);
    const inputRef = useRef(null);
    const [requestDisabled, setRequestDisabled] = useState(true)

    const [dispatchFrom, setDispatchFrom] = useState(null);

    // ✅ ハンドラもここで定義
    const handleDispatchDateChange = (date) => {
        setDispatchFrom(date);
    };


    //const addDetail = () => {
    //    setFormData(prev => ({
    //        ...prev,
    //        details: [
    //            ...prev.details,
    //            {
    //                id: getNewId,
    //                caseNo: '',
    //                arrivalDate: '',
    //                itemCode: '',
    //                itemName: '',
    //                unit: '',
    //                quantity: 0
    //            }
    //        ]
    //    }));
    //};

    // 2. 明細追加（呼び出し方修正）
    const addDetail = () => {
        setFormData(prev => ({
            ...prev,
            details: [
                ...prev.details,
                {
                    id: getNewId(),
                    caseNo: '',
                    arrivalDate: '',
                    itemCode: '',
                    itemName: '',
                    unit: '',
                    quantity: 0
                }
            ]
        }));
    };


    //const updateDetail = (id, name, value) => {
    //    setFormData(prev => {
    //        const newDetails = [...prev.details];
    //        newDetails.map(detail => {
    //            if (detail.id === id) {
    //                [name] = value;
    //                return;
    //            }
    //        });
    //        return {
    //            ...prev,
    //            details: newDetails
    //        };
    //    });
    //};

    // 3. 明細更新（ロジック修正）
    const updateDetail = (id, name, value) => {
        setFormData(prev => {
            const newDetails = prev.details.map(detail =>
                detail.id === id ? { ...detail, [name]: value } : detail
            );
            return { ...prev, details: newDetails };
        });
    };


    //const deleteDetail = id => {
    //    setFormData({
    //        ...formData,
    //        details: formData.details.filter(detail => detail.id !== id)
    //    });
    //};

    const deleteDetail = (id) => {
        setFormData(prev => ({
            ...prev,
            details: prev.details.filter(detail => detail.id !== id)
        }));
    };

    const handleOpenFileDialog = () => {
        inputRef.current.click();
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setSelectedFile(e.target.files[0])
        }
    }

    const handleDeleteLink = () => {
        setSelectedFile(null);
        if (inputRef.current) {
            inputRef.current.value = '';
        }
    }

    const handleDraft = () => {
        setFormData({ requestId: 'R2506-001' });
        setRequestDisabled(false);
    };

    return (
        <div className="form-wrapper">
            <header>
                <h2 className="form-title">材料購買申請</h2>
                <div className="form-header-copy">
                    <button className="form-button" type="button">コピー</button>
                </div>
            </header>
            <div className="form-main">
                <div className="form-section">
                    <table className="form-table">
                        <tr bgcolor="#d3d3d3">
                            <td>案件No.</td>
                            <td>WBS番号</td>
                        </tr>
                        <tr>
                            <td><input className="table-text-disabled" name="caseNo" value={formData.caseNo} disabled /></td>
                            <td><input className="table-text-disabled" name="wbsNo" value={formData.wbsNo} disabled /></td>
                        </tr>
                    </table>
                </div>

                {/*<div className="form-section">*/}
                {/*    <table className="form-table">*/}
                {/*        <tr bgcolor="#d3d3d3">*/}
                {/*            <td>材料購買ID</td>*/}
                {/*            <td colSpan="3">依頼者</td>*/}
                {/*        </tr>*/}
                {/*        <tr>*/}
                {/*            <td><input className="table-text-disabled" name="requestId" value={formData.requestId} disabled /></td>*/}
                {/*            <td className="table-border-none-right"><input className="table-text-disabled" name="requesterOffice" value={formData.requesterOffice} disabled /></td>*/}
                {/*            <td className="table-border-none-side"><input className="table-text-disabled" name="requesterDept" value={formData.requesterDept} disabled /></td>*/}
                {/*            <td className="table-border-none-left"><input className="table-text-disabled" name="requester" value={formData.requester} disabled /></td>*/}
                {/*        </tr>*/}
                {/*    </table>*/}
                {/*</div>*/}

                {/*<div className="form-section">*/}
                {/*    <table className="form-table-wide">*/}
                {/*        <tr bgcolor="#d3d3d3">*/}
                {/*            <td>件名</td>*/}
                {/*        </tr>*/}
                {/*        <tr>*/}
                {/*            <td><input className="table-text" type="text" name="subject1" value={formData.subject1} onChange={(e) => setFormData(prev => ({ ...prev, subject1: e.target.value }))} /></td>*/}
                {/*        </tr>*/}
                {/*        <tr>*/}
                {/*            <td><input className="table-text" type="text" name="subject2" value={formData.subject2} onChange={(e) => setFormData(prev => ({ ...prev, subject2: e.target.value }))} /></td>*/}
                {/*        </tr>*/}
                {/*    </table>*/}
                {/*</div>*/}

                <div className="form-section-flex">
                    <table className="form-table">
                        <tr bgcolor="#d3d3d3">
                            <td>添付</td>
                        </tr>
                        <tr>
                            <td className="td-file">
                                <button className="button-file" disabled={selectedFile} onClick={handleOpenFileDialog}>ファイルの選択</button>
                                <input hidden ref={inputRef} className="button-file" type="file" disabled={selectedFile} onChange={handleFileChange} />
                                {selectedFile &&
                                    <><a href='' onClick={handleDeleteLink} >★</a>
                                        <a href={URL.createObjectURL(selectedFile)} download={selectedFile.name}>{selectedFile.name}</a></>
                                }
                            </td>
                        </tr>
                    </table>

                    <table className="form-table-wide">
                        <tr bgcolor="#d3d3d3">
                            <td>ファイルパス</td>
                        </tr>
                        <tr>
                            <td><input className="table-text" type="text" value={formData.filePath} onChange={(e) => setFormData(prev => ({ ...prev, filePath: e.target.value }))} /></td>
                        </tr>
                    </table>
                </div>
            </div>

            <div className="form-section">
                <button className="form-button" type="button" onClick={addDetail}>＋追加</button>
            </div>

            {/*<td><input className="table-text" type="date" name="dispatchFrom" value={formData.dispatchFrom} onChange={handleDispatchDateChange} /></td>*/}
            <td><DatePicker
                selected={dispatchFrom}
                onChange={handleDispatchDateChange}
                dateFormat="yyyy/MM/dd"
                placeholderText="📅"
                isClearable
            /></td>

            <div className="form-section">
                <table className="form-table">
                    <thead>
                        <tr bgcolor="#d3d3d3">
                            <td></td>
                            <td>案件No.</td>
                            <td>現品到着指定日</td>
                            <td>品目コード/グループ</td>
                            <td>品目名</td>
                            <td>単位</td>
                            <td>数量</td>
                            {/*<td>単価</td>*/}
                            {/*<td>金額</td>*/}
                            {/*<td>記事番号</td>*/}
                            {/*<td>添付書類</td>*/}
                            {/*<td>備考(使用目的)</td>*/}
                        </tr>
                    </thead>
                    <tbody>
                        {formData.details.map((detail) => (
                            <tr key={detail.id}>
                                <td>
                                    <a href="#" onClick={(e) => { e.preventDefault(); deleteDetail(detail.id); }}>⊖</a>
                                </td>
                                <td>
                                    <span className="search-icon">🔍</span>
                                    <input
                                        className="table-text-with-icon"
                                        name="caseNo"
                                        value={detail.caseNo}
                                        onChange={(e) => updateDetail(detail.id, e.target.name, e.target.value)}
                                    />
                                </td>
                                <td>
                                    <input
                                        className="table-text"
                                        type="date"
                                        name="arrivalDate"
                                        value={detail.arrivalDate}
                                        onChange={(e) => updateDetail(detail.id, e.target.name, e.target.value)}
                                    />
                                </td>
                                <td>
                                    <span className="search-icon">🔍</span>
                                    <input
                                        className="table-text-with-icon"
                                        name="itemCode"
                                        value={detail.itemCode}
                                        onChange={(e) => updateDetail(detail.id, e.target.name, e.target.value)}
                                    />
                                </td>
                                <td>
                                    <input
                                        className="table-text"
                                        name="itemName"
                                        value={detail.itemName}
                                        onChange={(e) => updateDetail(detail.id, e.target.name, e.target.value)}
                                    />
                                </td>
                                <td>
                                    <input
                                        className="table-text"
                                        name="unit"
                                        value={detail.unit}
                                        onChange={(e) => updateDetail(detail.id, e.target.name, e.target.value)}
                                    />
                                </td>
                                <td>
                                    <input
                                        className="table-text"
                                        type="number"
                                        name="quantity"
                                        value={detail.quantity}
                                        onChange={(e) => updateDetail(detail.id, e.target.name, e.target.value)}
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <footer>
                <div className="form-footer">
                    <button className="form-button" type="button" onClick={handleDraft}>下書</button>
                    <button className="form-button" type="button" disabled={requestDisabled}>承認依頼</button>
                </div>
            </footer>
        </div>
    );
}







